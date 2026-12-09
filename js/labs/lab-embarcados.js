// Laboratorio interativo de Embarcados:
// Modo 1: Arduino Nano Bloqueante vs Nao-Bloqueante (LED D13, D9, Botao D2, WAIT, framing)
// Modo 2: Monitor Serial v2 + Primitivas Q?JO! RF24 (meias -> sapatos + timeout)
import { escapeHtml } from '../utils.js';

export function mountArduinoSerial(container) {
  let mode = 'nano'; // 'nano' | 'rf24'
  let firmware = 'bloqueante';
  let led9 = false;
  let led13 = false;
  let btnDown = false;
  let blockedUntil = 0;
  let simTimer = null;

  // Estado RF24
  let rfRunning = false;
  let rfMod1Blink = false;
  let rfMod2Blink = false;
  let rfBlinkPhase = false;
  let rfResolver = null;
  let rfTimeoutId = null;

  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Simulador Web Serial: Arduino Nano &amp; Rede RF24 (Q?JO!)</h3>
          <small class="muted">Experimente o travamento do <code>delay()</code> em <code>bloqueante.ino</code> e rode o exercício assíncrono de <code>exercicio.js</code>.</small>
        </div>
        <div class="tabs">
          <button class="tab-btn active" id="emb-tab-nano">Instr. 1: Bloqueante vs. Não-Bloqueante</button>
          <button class="tab-btn" id="emb-tab-rf24">Instr. 3: Q?JO! + Uno_RF24</button>
        </div>
      </div>

      <div id="emb-pane-nano" class="stack-md">
        <div class="lab-controls">
          <div class="field"><label>Firmware</label>
            <select id="nano-fw">
              <option value="bloqueante">bloqueante.ino (while/delay)</option>
              <option value="nao_bloqueante">nao_bloqueante.ino (millis + EVT)</option>
            </select>
          </div>
          <button class="btn btn-secondary btn-sm nano-cmd" data-cmd="PING">PING</button>
          <button class="btn btn-secondary btn-sm nano-cmd" data-cmd="LED ON">LED ON</button>
          <button class="btn btn-secondary btn-sm nano-cmd" data-cmd="LED OFF">LED OFF</button>
          <button class="btn btn-secondary btn-sm nano-cmd" data-cmd="READ BTN">READ BTN</button>
          <button class="btn btn-secondary btn-sm nano-cmd" data-cmd="WAIT 3000">WAIT 3000</button>
          <button class="btn btn-primary btn-sm" id="nano-btn">Segurar/Soltar Botão D2</button>
        </div>

        <div class="grid-3">
          <div class="card row-gap-md"><span class="led-orb" id="orb-d13"></span><div><strong>LED Vida (D13)</strong><br><small class="muted" id="lbl-d13">Só pisca por comando</small></div></div>
          <div class="card row-gap-md"><span class="led-orb" id="orb-d9"></span><div><strong>LED Externo (D9 + 220Ω)</strong><br><small class="muted" id="lbl-d9">Desligado</small></div></div>
          <div class="card row-gap-md"><span class="led-orb" id="orb-btn"></span><div><strong>Botão D2 (INPUT_PULLUP)</strong><br><small class="muted" id="lbl-btn">HIGH (solto)</small></div></div>
        </div>

        <div class="serial-console" id="nano-log"></div>
      </div>

      <div id="emb-pane-rf24" class="stack-md" hidden>
        <div class="lab-controls">
          <button class="btn btn-primary btn-sm" id="rf-exec">EXECUTAR EXERCÍCIO (Meias → Sapatos)</button>
          <span class="badge" id="rf-state">Aguardando início</span>
          <small class="muted">Timeout reduzido para 6 s no simulador para testar sem esperar 20 s.</small>
        </div>
        <div class="grid-2">
          <div class="card row-between">
            <div class="row-gap-md"><span class="led-orb" id="rf-led1"></span><div><strong>Módulo 1: MEIAS</strong><br><small class="muted" id="rf-lbl1">LED parado (1:p0)</small></div></div>
            <button class="btn btn-secondary btn-sm" id="rf-btn1">Botão Módulo 1</button>
          </div>
          <div class="card row-between">
            <div class="row-gap-md"><span class="led-orb" id="rf-led2"></span><div><strong>Módulo 2: SAPATOS</strong><br><small class="muted" id="rf-lbl2">LED parado (2:p0)</small></div></div>
            <button class="btn btn-secondary btn-sm" id="rf-btn2">Botão Módulo 2</button>
          </div>
        </div>
        <div class="serial-console" id="rf-log"></div>
      </div>
    </div>
  `;

  const $ = id => container.querySelector('#' + id);

  function logNano(txt) {
    const el = $('nano-log');
    if (!el) return;
    el.innerHTML += `<div>${escapeHtml(txt)}</div>`;
    el.scrollTop = el.scrollHeight;
  }

  function logRf(txt) {
    const el = $('rf-log');
    if (!el) return;
    el.innerHTML += `<div>${escapeHtml(txt)}</div>`;
    el.scrollTop = el.scrollHeight;
  }

  function updateNanoVisuals() {
    if (!$('orb-d13')) return;
    $('orb-d13').className = 'led-orb ' + (led13 ? 'on-amber' : '');
    $('orb-d9').className = 'led-orb ' + (led9 ? 'on-green' : '');
    $('lbl-d9').textContent = led9 ? 'HIGH (Ligado)' : 'LOW (Desligado)';
    $('orb-btn').className = 'led-orb ' + (btnDown ? 'on-blue' : '');
    $('lbl-btn').textContent = btnDown ? 'LOW (Pressionado)' : 'HIGH (Solto)';
  }

  function sendNanoCmd(cmd) {
    logNano(`→ ${cmd}`);
    const now = Date.now();
    if (firmware === 'bloqueante' && now < blockedUntil) {
      logNano('... [CPU travada no delay()! Comando aguarda no buffer UART até o fim do WAIT]');
      setTimeout(() => processNanoCmd(cmd), blockedUntil - now + 40);
      return;
    }
    processNanoCmd(cmd);
  }

  function processNanoCmd(cmd) {
    if (firmware === 'bloqueante') led13 = !led13;
    if (cmd === 'PING') logNano('← OK PONG');
    else if (cmd === 'LED ON') { led9 = true; logNano('← OK LED ON'); }
    else if (cmd === 'LED OFF') { led9 = false; logNano('← OK LED OFF'); }
    else if (cmd === 'READ BTN') logNano(btnDown ? '← OK BTN DOWN' : '← OK BTN UP');
    else if (cmd === 'WAIT 3000') {
      if (firmware === 'nao_bloqueante') {
        logNano('← ERR COMANDO_DESCONHECIDO (nao_bloqueante.ino proíbe delay!)');
      } else {
        blockedUntil = Date.now() + 3000;
        logNano('⏳ Arduino travado em delay(3000)... tente apertar o botão D2 ou enviar LED ON agora!');
        setTimeout(() => {
          logNano('← OK WAIT 3000');
          if (btnDown) logNano('← EVT BTN DOWN (só percebeu agora)');
          updateNanoVisuals();
        }, 3000);
      }
    }
    if (firmware === 'bloqueante' && btnDown && cmd !== 'WAIT 3000') {
      logNano('← EVT BTN DOWN (checado só após comando)');
    }
    updateNanoVisuals();
  }

  $('nano-fw').onchange = e => {
    firmware = e.target.value;
    blockedUntil = 0;
    $('lbl-d13').textContent = firmware === 'nao_bloqueante' ? 'Pisca a cada 500 ms (millis)' : 'Só alterna após cada comando';
    logNano(`• Reset simulado → ← READY ${firmware === 'nao_bloqueante' ? 'NAO_BLOQUEANTE' : 'BLOQUEANTE'}`);
  };
  container.querySelectorAll('.nano-cmd').forEach(b => b.onclick = () => sendNanoCmd(b.dataset.cmd));
  $('nano-btn').onclick = () => {
    btnDown = !btnDown;
    updateNanoVisuals();
    if (firmware === 'nao_bloqueante') {
      logNano(`← ${btnDown ? 'EVT BTN DOWN' : 'EVT BTN UP'} (imediato após debounce 30 ms!)`);
    } else if (Date.now() < blockedUntil) {
      logNano('• [Você clicou D2 durante o delay(3000), mas o firmware bloqueante não leu o pino!]');
    }
  };

  // Loop 500ms para LED D13 no nao_bloqueante e blink RF24
  simTimer = setInterval(() => {
    if (!document.body.contains(container)) { clearInterval(simTimer); return; }
    if (firmware === 'nao_bloqueante') {
      led13 = !led13;
      updateNanoVisuals();
    }
    rfBlinkPhase = !rfBlinkPhase;
    if ($('rf-led1')) {
      $('rf-led1').className = 'led-orb ' + (rfMod1Blink && rfBlinkPhase ? 'on-green' : '');
      $('rf-led2').className = 'led-orb ' + (rfMod2Blink && rfBlinkPhase ? 'on-green' : '');
    }
  }, 500);

  // Modo RF24 Q?JO!
  const OBJETOS = { 1: 'meias', 2: 'sapatos' };
  function AGUARDAR_OBJETO(duracao) {
    return new Promise(resolve => {
      rfTimeoutId = setTimeout(() => {
        rfResolver = null;
        resolve(null);
      }, duracao);
      rfResolver = obj => {
        clearTimeout(rfTimeoutId);
        rfResolver = null;
        resolve(obj);
      };
    });
  }

  async function runRfExercise() {
    if (rfRunning) return;
    rfRunning = true;
    $('rf-exec').disabled = true;
    $('rf-state').textContent = 'Etapa 1: esperando meias (6 s)...';
    logRf('INSTRUÇÃO: Vista as meias');
    logRf('> 1:p10');
    rfMod1Blink = true;
    let sinalizado = await AGUARDAR_OBJETO(6000);
    logRf('> 1:p0');
    rfMod1Blink = false;
    let ok = (sinalizado === 'meias');

    if (ok) {
      $('rf-state').textContent = 'Etapa 2: esperando sapatos (6 s)...';
      logRf('INSTRUÇÃO: Calce os sapatos');
      logRf('> 2:p10');
      rfMod2Blink = true;
      sinalizado = await AGUARDAR_OBJETO(6000);
      logRf('> 2:p0');
      rfMod2Blink = false;
      ok = (sinalizado === 'sapatos');
    }

    if (ok) logRf('INSTRUÇÃO: Exercício concluído com êxito! ✅');
    else if (sinalizado === null) logRf('INSTRUÇÃO: Exercício não concluído: tempo esgotado. ⏱');
    else logRf(`INSTRUÇÃO: Exercício não concluído: objeto errado (${sinalizado}). ❌`);

    $('rf-state').textContent = 'Concluído';
    $('rf-exec').disabled = false;
    rfRunning = false;
  }

  function pressRfMod(id) {
    const line = `[Módulo ${id}] Botão PRESSIONADO`;
    logRf(line);
    if (rfResolver && OBJETOS[id]) rfResolver(OBJETOS[id]);
  }

  $('rf-exec').onclick = runRfExercise;
  $('rf-btn1').onclick = () => pressRfMod(1);
  $('rf-btn2').onclick = () => pressRfMod(2);

  $('emb-tab-nano').onclick = () => {
    mode = 'nano';
    $('emb-tab-nano').classList.add('active');
    $('emb-tab-rf24').classList.remove('active');
    $('emb-pane-nano').hidden = false;
    $('emb-pane-rf24').hidden = true;
  };
  $('emb-tab-rf24').onclick = () => {
    mode = 'rf24';
    $('emb-tab-rf24').classList.add('active');
    $('emb-tab-nano').classList.remove('active');
    $('emb-pane-rf24').hidden = false;
    $('emb-pane-nano').hidden = true;
  };

  logNano('• Simulador pronto → ← READY BLOQUEANTE');
  updateNanoVisuals();
}
