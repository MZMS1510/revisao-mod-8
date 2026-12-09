// Laboratorios interativos de Design (Fitts + POUR), Negocios (Rogers + Abismo + Yunus) e Lideranca (Tech Lead Etico + Lencioni)
import { escapeHtml } from '../utils.js';

export function mountDesignFittsPour(container) {
  let clicks = 0;
  let lastClickTime = 0;
  let totalTime = 0;
  let side = 'left';

  container.innerHTML = `
    <div class="lab-panel stack-md">
      <h3 style="margin:0">Laboratório de Ergonomia &amp; Acessibilidade (Lei de Fitts + POUR)</h3>
      <div class="grid-2">
        <div class="card stack-sm">
          <strong>1. Experimento ao Vivo — Lei de Fitts: MT = A + B·log₂(2D/W)</strong>
          <div class="lab-controls">
            <div class="field"><label>Distância D (px): <span id="fit-d-v">240</span></label><input type="range" id="fit-d" min="80" max="320" value="240"></div>
            <div class="field"><label>Largura W (px): <span id="fit-w-v">44</span></label><input type="range" id="fit-w" min="16" max="88" value="44"></div>
          </div>
          <div id="fit-formula" class="math-block"></div>
          <div id="fit-arena" style="position:relative;height:130px;background:var(--bg-surface-2);border:1px solid var(--border);border-radius:10px;overflow:hidden">
            <button id="fit-t-left" class="btn btn-primary" style="position:absolute;top:50%;transform:translateY(-50%)">Alvo A</button>
            <button id="fit-t-right" class="btn btn-secondary" style="position:absolute;top:50%;transform:translateY(-50%)">Alvo B</button>
          </div>
          <small class="muted" id="fit-stats">Alterne cliques entre o botão colorido e o outro para medir seu tempo médio real.</small>
        </div>

        <div class="card stack-sm">
          <strong>2. Simulador Rápido: POUR &amp; Técnicas de Moderação</strong>
          <div id="pour-quiz" class="stack-sm"></div>
        </div>
      </div>
    </div>
  `;

  const $ = id => container.querySelector('#' + id);
  function updateFitts() {
    const D = Number($('fit-d').value);
    const W = Number($('fit-w').value);
    $('fit-d-v').textContent = D;
    $('fit-w-v').textContent = W;
    const idBits = Math.log2((2 * D) / W);
    $('fit-formula').innerHTML = `Índice de Dificuldade ID = log₂(2·${D} / ${W}) = <strong>${idBits.toFixed(2)} bits</strong>`;
    const cx = 200;
    $('fit-t-left').style.width = `${W}px`;
    $('fit-t-left').style.left = `${Math.max(8, cx - D / 2 - W / 2)}px`;
    $('fit-t-right').style.width = `${W}px`;
    $('fit-t-right').style.left = `${Math.min(390 - W, cx + D / 2 - W / 2)}px`;
  }

  function clickTarget(which) {
    if (which !== side) return;
    const now = performance.now();
    if (lastClickTime > 0) {
      totalTime += (now - lastClickTime);
      clicks++;
      $('fit-stats').textContent = `${clicks} transições medidas · Tempo médio real: ${(totalTime / clicks).toFixed(0)} ms`;
    }
    lastClickTime = now;
    side = side === 'left' ? 'right' : 'left';
    $('fit-t-left').className = 'btn ' + (side === 'left' ? 'btn-primary' : 'btn-secondary');
    $('fit-t-right').className = 'btn ' + (side === 'right' ? 'btn-primary' : 'btn-secondary');
  }

  $('fit-t-left').onclick = () => clickTarget('left');
  $('fit-t-right').onclick = () => clickTarget('right');
  $('fit-d').oninput = () => { clicks = 0; totalTime = 0; lastClickTime = 0; updateFitts(); };
  $('fit-w').oninput = () => { clicks = 0; totalTime = 0; lastClickTime = 0; updateFitts(); };
  updateFitts();

  const cases = [
    { q: 'Formulário onde o placeholder some ao digitar e deixa o campo sem rótulo.', ans: 'Compreensível (U)', opts: ['Perceptível (P)', 'Operável (O)', 'Compreensível (U)', 'Robusto (R)'] },
    { q: 'Participante pergunta "Esse botão é o de salvar?", moderador responde "O que você espera que aconteça se clicar nele?".', ans: 'Técnica Bumerangue', opts: ['Técnica Eco', 'Técnica Bumerangue', 'Técnica Columbo', 'Indução'] },
    { q: 'Sistema altera automaticamente o texto para maiúsculas e leitor de tela não avisa estado atualizado.', ans: 'Robusto (R)', opts: ['Perceptível (P)', 'Operável (O)', 'Compreensível (U)', 'Robusto (R)'] }
  ];
  $('pour-quiz').innerHTML = cases.map((c, idx) => `
    <div style="padding:10px;border:1px solid var(--border);border-radius:8px">
      <div style="font-size:0.86rem;margin-bottom:6px"><strong>Caso ${idx + 1}:</strong> ${escapeHtml(c.q)}</div>
      <div class="row-gap-sm">${c.opts.map(o => `<button class="btn btn-ghost btn-xs pq-btn" data-idx="${idx}" data-opt="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}</div>
      <div id="pq-res-${idx}" style="margin-top:4px;font-size:0.8rem"></div>
    </div>
  `).join('');
  container.querySelectorAll('.pq-btn').forEach(b => {
    b.onclick = () => {
      const idx = Number(b.dataset.idx);
      const ok = b.dataset.opt === cases[idx].ans;
      $(`pq-res-${idx}`).innerHTML = ok ? '<span style="color:var(--success)">✅ Correto!</span>' : `<span style="color:var(--danger)">❌ Resposta: ${cases[idx].ans}</span>`;
    };
  });
}

export function mountNegociosRogers(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <h3 style="margin:0">Painel Curva de Rogers, Abismo de Moore &amp; Sustentabilidade</h3>
      <div class="grid-2">
        <div class="card stack-sm">
          <strong>Avalie os 5 Atributos de Rogers para o Projeto FMUSP (1 a 5)</strong>
          <div class="stack-sm">
            ${[['v', 'Vantagem relativa'], ['c', 'Compatibilidade'], ['s', 'Simplicidade'], ['t', 'Testabilidade'], ['o', 'Observabilidade']].map(([k, lbl]) => `
              <div class="row-between"><label style="font-size:0.86rem">${lbl}</label><input type="range" min="1" max="5" value="${k === 'c' ? 2 : 4}" id="rog-${k}"> <span id="rog-val-${k}">${k === 'c' ? 2 : 4}</span></div>
            `).join('')}
          </div>
          <div id="rog-diag" class="callout trap" style="margin-top:8px"></div>
        </div>
        <div class="card stack-sm">
          <strong>Curva de Rogers (1962) &amp; Abismo de Moore (1991)</strong>
          <svg viewBox="0 0 380 180" style="width:100%;background:var(--bg-surface-2);border-radius:8px">
            <path d="M 15 150 Q 95 145, 130 95 T 190 25 T 250 95 T 365 150" fill="none" stroke="#60a5fa" stroke-width="3"/>
            <line x1="112" y1="15" x2="112" y2="160" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 3"/>
            <text x="116" y="28" fill="#fbbf24" font-size="10" font-weight="bold">ABISMO (Moore)</text>
            <text x="20" y="168" fill="#94a3b8" font-size="9">Inov 2,5%</text>
            <text x="68" y="168" fill="#94a3b8" font-size="9">Adot. 13,5%</text>
            <text x="148" y="168" fill="#94a3b8" font-size="9">Maioria Inic. 34%</text>
            <text x="235" y="168" fill="#94a3b8" font-size="9">Tardia 34%</text>
            <text x="312" y="168" fill="#94a3b8" font-size="9">Retard. 16%</text>
          </svg>
          <small class="muted">Visionários (16%) aceitam o piloto FMUSP; para cruzar o Abismo rumo aos 34% da Maioria Inicial é preciso <strong>1 nicho + produto inteiro</strong> (suporte, treino, manutenção).</small>
        </div>
      </div>
    </div>
  `;
  const $ = id => container.querySelector('#' + id);
  const names = { v: 'Vantagem relativa', c: 'Compatibilidade', s: 'Simplicidade', t: 'Testabilidade', o: 'Observabilidade' };
  function update() {
    let minKey = 'v', minVal = 6, sum = 0;
    for (const k of Object.keys(names)) {
      const val = Number($(`rog-${k}`).value);
      $(`rog-val-${k}`).textContent = val;
      sum += val;
      if (val < minVal) { minVal = val; minKey = k; }
    }
    $('rog-diag').innerHTML = `<div class="callout-title">Gargalo da Sprint: ${names[minKey]} (${minVal}/5)</div><p>Pontuação média: ${(sum / 5).toFixed(1)}/5. No Canvas da Atividade 3, sua decisão técnica da sprint deve atacar diretamente <strong>${names[minKey]}</strong> para preparar a travessia do Abismo.</p>`;
  }
  Object.keys(names).forEach(k => $(`rog-${k}`).oninput = update);
  update();
}

export function mountLiderancaTechlead(container) {
  const scenarios = [
    {
      title: 'Cenário 1: FinTech PaySafe (24h antes do go-live)',
      desc: 'A dev sênior encontra buffer overflow crítico na biblioteca criptográfica sob alta concorrência (3 semanas para corrigir). CFO/PO dizem: "Sobe agora ou fechamos; corrigimos na próxima sprint."',
      choices: [
        { label: 'Aceitar o deploy calado para evitar conflito com os diretores.', ok: false, fb: 'Violência simbólica (Bourdieu) + repetição exata da Inversão do Critério de Segurança da Challenger.' },
        { label: 'Documentar o risco formalmente, levar a dev sênior à reunião, recusar assinar go-live inseguro e negociar mitigação/escopo com dados.', ok: true, fb: 'Correto! Aplica o Checklist do Tech Lead Ético e os 4 Pilares de Greer (especialização + redução da distância de poder).' }
      ]
    },
    {
      title: 'Cenário 2: Diagnóstico Lencioni no Time CC08',
      desc: 'As dailies duram 5 minutos sem ninguém discordar de nada ("tudo ótimo!"), mas na véspera da entrega 3 tarefas críticas estão atrasadas e ninguém cobra ninguém.',
      choices: [
        { label: 'Implementar técnica de "mineradores" + líder assumir erros primeiro (vulnerabilidade) e estimular cobrança entre pares.', ok: true, fb: 'Perfeito! Harmonia artificial indica Medo do Conflito vindo da Ausência de Confiança, gerando Fuga da Responsabilidade.' },
        { label: 'Proibir discussões técnicas nas reuniões e cobrar todos no privado.', ok: false, fb: 'Agrava tanto o Medo do Conflito quanto a Fuga da Responsabilidade.' }
      ]
    }
  ];

  container.innerHTML = `
    <div class="lab-panel stack-md">
      <h3 style="margin:0">Simulador de Decisão: Tech Lead Ético &amp; Lencioni</h3>
      <div class="stack-md">
        ${scenarios.map((sc, i) => `
          <div class="card stack-sm">
            <strong>${escapeHtml(sc.title)}</strong>
            <p class="muted" style="margin:0">${escapeHtml(sc.desc)}</p>
            <div class="stack-sm">
              ${sc.choices.map((ch, j) => `<button class="btn btn-secondary btn-sm tl-choice" style="justify-content:flex-start;text-align:left" data-s="${i}" data-c="${j}">${escapeHtml(ch.label)}</button>`).join('')}
            </div>
            <div id="tl-fb-${i}"></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('.tl-choice').forEach(btn => {
    btn.onclick = () => {
      const s = Number(btn.dataset.s);
      const c = Number(btn.dataset.c);
      const ch = scenarios[s].choices[c];
      container.querySelector(`#tl-fb-${s}`).innerHTML = `<div class="callout ${ch.ok ? 'intuition' : 'trap'}"><div class="callout-title">${ch.ok ? 'Decisão Alinhada aos Pilares' : 'Alerta de Patologia de Poder'}</div><p>${escapeHtml(ch.fb)}</p></div>`;
    };
  });
}
