// Laboratorios interativos de Computacao (AMAT/Amdahl, Pipeline, Concorrencia/Banqueiro, Escalonamento/Paginacao)
import { escapeHtml } from '../utils.js';

export function simulateScheduling(tasks, policy, quantum = 2) {
  const n = tasks.length;
  const rem = tasks.map(t => ({ ...t, rem: t.burst, firstRun: null, finish: 0 }));
  const timeline = [];
  let time = 0;

  if (policy === 'FIFO') {
    for (const t of rem) {
      timeline.push({ name: t.name, start: time, end: time + t.burst });
      time += t.burst;
      t.finish = time;
    }
  } else if (policy === 'SJF') {
    const sorted = [...rem].sort((a, b) => a.burst - b.burst);
    for (const t of sorted) {
      timeline.push({ name: t.name, start: time, end: time + t.burst });
      time += t.burst;
      t.finish = time;
    }
  } else {
    const q = [...rem];
    const safeQuantum = Math.max(1, Number(quantum) || 1);
    while (q.length > 0) {
      const cur = q.shift();
      const slice = Math.min(safeQuantum, cur.rem);
      timeline.push({ name: cur.name, start: time, end: time + slice });
      time += slice;
      cur.rem -= slice;
      if (cur.rem > 0) q.push(cur);
      else cur.finish = time;
    }
  }

  let contextSwitches = 0;
  for (let i = 1; i < timeline.length; i++) {
    if (timeline[i].name !== timeline[i - 1].name) contextSwitches++;
  }
  const waits = rem.map(t => ({
    name: t.name,
    burst: t.burst,
    finish: t.finish,
    wait: t.finish - t.burst
  }));
  const avgWait = waits.reduce((s, w) => s + w.wait, 0) / n;
  return { timeline, waits, avgWait, contextSwitches, totalTime: time };
}

export function simulatePaging(refs, framesCount, policy) {
  const frames = [];
  const lastUsed = new Map();
  let faults = 0;
  const steps = [];

  refs.forEach((page, stepIdx) => {
    const hit = frames.includes(page);
    let evicted = null;
    if (!hit) {
      faults++;
      if (frames.length < framesCount) {
        frames.push(page);
      } else {
        if (policy === 'FIFO') {
          evicted = frames.shift();
          frames.push(page);
        } else {
          // LRU
          let victimIdx = 0;
          let oldest = Infinity;
          frames.forEach((p, idx) => {
            const u = lastUsed.get(p) ?? -1;
            if (u < oldest) {
              oldest = u;
              victimIdx = idx;
            }
          });
          evicted = frames[victimIdx];
          frames.splice(victimIdx, 1);
          frames.push(page);
        }
      }
    }
    lastUsed.set(page, stepIdx);
    steps.push({ step: stepIdx + 1, page, hit, evicted, snapshot: [...frames] });
  });
  return { faults, hits: refs.length - faults, steps };
}

export function runBanker(totalRes, procs, extraReq = null) {
  const cloned = procs.map(p => ({ ...p }));
  let avail = totalRes - cloned.reduce((s, p) => s + p.alloc, 0);
  const notes = [];

  if (extraReq) {
    const target = cloned.find(p => p.name === extraReq.name);
    if (!target) return { safe: false, order: [], notes: ['Processo inválido.'] };
    if (extraReq.amount > avail) {
      return { safe: false, order: [], notes: [`Negado de imediato: pediu ${extraReq.amount}, mas só há ${avail} livre(s).`] };
    }
    if (target.alloc + extraReq.amount > target.max) {
      return { safe: false, order: [], notes: [`Pedido excede o máximo declarado de ${target.name}.`] };
    }
    target.alloc += extraReq.amount;
    avail -= extraReq.amount;
    notes.push(`Simulando concessão de +${extraReq.amount} para ${target.name} → livres restantes = ${avail}.`);
  } else {
    notes.push(`Recursos livres iniciais = ${avail}.`);
  }

  let work = avail;
  const done = new Set();
  const order = [];
  let progress = true;
  while (progress && done.size < cloned.length) {
    progress = false;
    for (const p of cloned) {
      const need = p.max - p.alloc;
      if (!done.has(p.name) && need <= work) {
        notes.push(`${p.name} precisa de ${need} ≤ ${work} livres → executa e devolve ${p.alloc} → livres passam a ${work + p.alloc}.`);
        work += p.alloc;
        done.add(p.name);
        order.push(p.name);
        progress = true;
      }
    }
  }
  const safe = done.size === cloned.length;
  if (!safe) {
    const stuck = cloned.filter(p => !done.has(p.name)).map(p => `${p.name}(falta ${p.max - p.alloc})`).join(', ');
    notes.push(`ESTADO INSEGURO! Com ${work} livres, ninguém restante conclui: ${stuck}.`);
  }
  return { safe, order, avail, notes };
}

export function mountAmatAmdahl(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Simulador AMAT &amp; Lei de Amdahl</h3>
          <small class="muted">Compare cache L1/L2/DRAM e entenda por que otimizar 10× uma fração pequena não muda o tempo total.</small>
        </div>
        <div class="row-gap-sm">
          <button class="btn btn-secondary btn-sm" id="preset-rp-4">RP2040 XIP (4%)</button>
          <button class="btn btn-secondary btn-sm" id="preset-rp-loop">RP2040 Laço (0,2%)</button>
          <button class="btn btn-secondary btn-sm" id="preset-xeon">Xeon 2 Níveis</button>
        </div>
      </div>

      <div class="grid-2">
        <div class="card stack-sm">
          <strong>1. Calculadora AMAT (1 ou 2 Níveis)</strong>
          <div class="lab-controls">
            <div class="field"><label>t_acerto L1 (ciclos/ns)</label><input type="number" step="0.1" id="amat-t1" value="1"></div>
            <div class="field"><label>Taxa falta L1 (%)</label><input type="number" step="0.1" id="amat-m1" value="4"></div>
            <div class="field"><label>Penalidade L1 / t_L2</label><input type="number" step="0.1" id="amat-p1" value="50"></div>
            <div class="field"><label>Usar L2?</label><select id="amat-use-l2"><option value="0">Não (1 nível)</option><option value="1">Sim (2 níveis)</option></select></div>
            <div class="field"><label>Taxa falta L2 (%)</label><input type="number" step="0.1" id="amat-m2" value="20"></div>
            <div class="field"><label>Penalidade L2 (DRAM)</label><input type="number" step="1" id="amat-p2" value="170"></div>
          </div>
          <div id="amat-result" class="math-block"></div>
        </div>

        <div class="card stack-sm">
          <strong>2. Lei de Amdahl — Teto Assintótico</strong>
          <div class="lab-controls">
            <div class="field" style="flex:1"><label>Fração melhorada F: <span id="amd-f-val">50%</span></label><input type="range" min="1" max="99" value="50" id="amd-f"></div>
            <div class="field" style="flex:1"><label>Fator de speedup S: <span id="amd-s-val">10×</span></label><input type="range" min="1" max="100" value="10" id="amd-s"></div>
          </div>
          <div id="amdahl-result" class="math-block"></div>
          <svg id="amdahl-svg" viewBox="0 0 380 120" style="width:100%;height:auto;background:var(--bg-surface-2);border-radius:8px"></svg>
        </div>
      </div>
    </div>
  `;

  const $ = id => container.querySelector('#' + id);
  function update() {
    const t1 = Number($('amat-t1').value) || 0;
    const m1 = (Number($('amat-m1').value) || 0) / 100;
    const p1 = Number($('amat-p1').value) || 0;
    const useL2 = $('amat-use-l2').value === '1';
    const m2 = (Number($('amat-m2').value) || 0) / 100;
    const p2 = Number($('amat-p2').value) || 0;

    let amat, formula;
    if (!useL2) {
      amat = t1 + m1 * p1;
      formula = `AMAT = ${t1} + ${m1.toFixed(4)} × ${p1} = <strong>${amat.toFixed(3)}</strong>`;
    } else {
      const l2 = p1 + m2 * p2;
      amat = t1 + m1 * l2;
      formula = `AMAT_L2 = ${p1} + ${m2.toFixed(3)}×${p2} = ${l2.toFixed(2)}<br>AMAT = ${t1} + ${m1.toFixed(4)} × ${l2.toFixed(2)} = <strong>${amat.toFixed(3)}</strong>`;
    }
    $('amat-result').innerHTML = formula;

    const F = Number($('amd-f').value) / 100;
    const S = Number($('amd-s').value);
    $('amd-f-val').textContent = `${Math.round(F * 100)}%`;
    $('amd-s-val').textContent = `${S}×`;
    const sp = 1 / ((1 - F) + F / S);
    const ceil = 1 / (1 - F);
    $('amdahl-result').innerHTML = `Speedup = 1 / ((1 − ${F.toFixed(2)}) + ${F.toFixed(2)}/${S}) = <strong>${sp.toFixed(3)}×</strong> &nbsp;|&nbsp; Teto (S→∞): <strong>${ceil.toFixed(2)}×</strong>`;

    // Curva SVG
    const maxS = 50;
    const maxY = Math.min(20, ceil * 1.15);
    const pts = [];
    for (let s = 1; s <= maxS; s++) {
      const yVal = 1 / ((1 - F) + F / s);
      const x = 32 + ((s - 1) / (maxS - 1)) * 330;
      const y = 104 - (Math.min(yVal, maxY) / maxY) * 86;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const ceilY = 104 - (Math.min(ceil, maxY) / maxY) * 86;
    const curX = 32 + ((Math.min(S, maxS) - 1) / (maxS - 1)) * 330;
    const curY = 104 - (Math.min(sp, maxY) / maxY) * 86;
    $('amdahl-svg').innerHTML = `
      <line x1="32" y1="${ceilY.toFixed(1)}" x2="362" y2="${ceilY.toFixed(1)}" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.5"/>
      <text x="38" y="${Math.max(14, ceilY - 4).toFixed(1)}" fill="#fbbf24" font-size="10">Teto assintótico: ${ceil.toFixed(2)}×</text>
      <polyline fill="none" stroke="#60a5fa" stroke-width="2.5" points="${pts.join(' ')}"/>
      <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="4.5" fill="#34d399"/>
      <text x="32" y="116" fill="#94a3b8" font-size="9">S = 1</text>
      <text x="320" y="116" fill="#94a3b8" font-size="9">S = 50</text>
    `;
  }

  $('preset-rp-4').onclick = () => { $('amat-t1').value = 1; $('amat-m1').value = 4; $('amat-p1').value = 50; $('amat-use-l2').value = '0'; update(); };
  $('preset-rp-loop').onclick = () => { $('amat-t1').value = 1; $('amat-m1').value = 0.2; $('amat-p1').value = 50; $('amat-use-l2').value = '0'; update(); };
  $('preset-xeon').onclick = () => { $('amat-t1').value = 2; $('amat-m1').value = 5; $('amat-p1').value = 7; $('amat-use-l2').value = '1'; $('amat-m2').value = 15; $('amat-p2').value = 170; update(); };
  container.querySelectorAll('input, select').forEach(el => el.addEventListener('input', update));
  update();
}

export function mountPipelineHazards(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Simulador de Pipeline (5 Estágios), Forwarding &amp; Previsor</h3>
          <small class="muted">Visualize hazards RAW, bolha Load-Use e reordenação do compilador do Exercício 2 de S02.</small>
        </div>
        <div class="row-gap-sm">
          <label class="badge"><input type="checkbox" id="pipe-fwd" checked> Adiantamento (Forwarding)</label>
          <label class="badge"><input type="checkbox" id="pipe-reorder"> Reordenar (Ex. 2)</label>
        </div>
      </div>

      <div id="pipe-diagram" class="table-wrap" style="padding:12px"></div>
      <div id="pipe-summary" class="math-block"></div>

      <div class="card stack-sm">
        <strong>Calculadora de Previsor de Desvios (CPI)</strong>
        <div class="lab-controls">
          <div class="field"><label>Desvios (%)</label><input type="number" id="bp-freq" value="25" min="0" max="100"></div>
          <div class="field"><label>Acerto do previsor (%)</label><input type="number" id="bp-acc" value="85" min="0" max="100"></div>
          <div class="field"><label>Penalidade erro (ciclos)</label><input type="number" id="bp-pen" value="2" min="1" max="30"></div>
        </div>
        <div id="bp-out" class="math-block"></div>
      </div>
    </div>
  `;

  const $ = id => container.querySelector('#' + id);
  function renderPipe() {
    const fwd = $('pipe-fwd').checked;
    const reorder = $('pipe-reorder').checked;
    const insts = reorder
      ? [
          { txt: '1: lw t0, 0(a0)', kind: 'load' },
          { txt: '3: addi a0, a0, 4', kind: 'alu' },
          { txt: '2: andi t1, t0, 255', kind: 'use1' },
          { txt: '4: slli t1, t1, 2', kind: 'alu' }
        ]
      : [
          { txt: '1: lw t0, 0(a0)', kind: 'load' },
          { txt: '2: andi t1, t0, 255', kind: 'use1' },
          { txt: '3: addi a0, a0, 4', kind: 'alu' },
          { txt: '4: slli t1, t1, 2', kind: 'use2' }
        ];

    const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
    const starts = [0];
    let stallTotal = 0;
    for (let i = 1; i < insts.length; i++) {
      let extra = 0;
      const prev = insts[i - 1];
      const cur = insts[i];
      if (!reorder && prev.kind === 'load' && cur.kind === 'use1') {
        extra = fwd ? 1 : 2;
      } else if (!reorder && i === 3 && !fwd) {
        extra = 1; // andi -> slli sem forwarding
      }
      stallTotal += extra;
      starts.push(starts[i - 1] + 1 + extra);
    }
    const totalCycles = starts[starts.length - 1] + 5;
    let rows = '';
    insts.forEach((ins, idx) => {
      let cells = '';
      for (let c = 0; c < totalCycles; c++) {
        const sIdx = c - starts[idx];
        const label = sIdx >= 0 && sIdx < 5 ? stages[sIdx] : '';
        const bg = label === 'EX' ? 'var(--accent-soft)' : label ? 'var(--bg-surface-3)' : 'transparent';
        cells += `<td><span class="gantt-cell" style="background:${bg}">${label}</span></td>`;
      }
      rows += `<tr><td style="white-space:nowrap"><code>${escapeHtml(ins.txt)}</code></td>${cells}</tr>`;
    });
    const hdr = Array.from({ length: totalCycles }, (_, i) => `<th>C${i + 1}</th>`).join('');
    $('pipe-diagram').innerHTML = `<table class="data-table"><thead><tr><th>Instrução</th>${hdr}</tr></thead><tbody>${rows}</tbody></table>`;
    $('pipe-summary').innerHTML = `Total: <strong>${totalCycles} ciclos</strong> (Bolhas inseridas: <strong>${stallTotal}</strong>) &nbsp;|&nbsp; ${reorder ? 'Reordenação eliminou a bolha Load-Use!' : fwd ? 'Forwarding reduziu Load-Use para 1 bolha.' : 'Sem forwarding: 2 bolhas em Load-Use + bolha ULA→ULA.'}`;
  }

  function renderBP() {
    const f = (Number($('bp-freq').value) || 0) / 100;
    const acc = (Number($('bp-acc').value) || 0) / 100;
    const pen = Number($('bp-pen').value) || 0;
    const cpi = 1 + f * (1 - acc) * pen;
    $('bp-out').innerHTML = `CPI = 1 + ${f.toFixed(2)} × ${(1 - acc).toFixed(2)} × ${pen} = <strong>${cpi.toFixed(3)}</strong>`;
  }

  $('pipe-fwd').onchange = renderPipe;
  $('pipe-reorder').onchange = renderPipe;
  ['bp-freq', 'bp-acc', 'bp-pen'].forEach(id => $(id).addEventListener('input', renderBP));
  renderPipe();
  renderBP();
}

export function mountOsConcurrency(container) {
  let raceStep = 0;
  let raceProtected = false;
  const raceTraceUnsafe = [
    { who: 'Estado Inicial', op: 'restantes = 10', regA: '—', regB: '—', mem: 10 },
    { who: 'Thread A', op: 'LOAD R1 ← restantes (lê 10)', regA: 10, regB: '—', mem: 10 },
    { who: 'Thread A', op: 'SUB R1 ← R1 - 1 (9)', regA: 9, regB: '—', mem: 10 },
    { who: '⚡ Preempção → Thread B', op: 'LOAD R2 ← restantes (lê 10 ainda!)', regA: 9, regB: 10, mem: 10 },
    { who: 'Thread A', op: 'STORE restantes ← 9', regA: 9, regB: 10, mem: 9 },
    { who: 'Thread B', op: 'SUB R2 ← 9; STORE restantes ← 9 (PERDEU 1 DOSE!)', regA: 9, regB: 9, mem: '9 ❌ (devia ser 8!)' }
  ];
  const raceTraceSafe = [
    { who: 'Estado Inicial', op: 'restantes = 10 | Mutex = livre', regA: '—', regB: '—', mem: 10 },
    { who: 'Thread A', op: 'DOWN(mutex) → trava obtida', regA: '—', regB: '—', mem: 10 },
    { who: 'Thread A', op: 'LOAD(10) → SUB(9) → STORE(9)', regA: 9, regB: '—', mem: 9 },
    { who: 'Thread B tenta entrar', op: 'DOWN(mutex) → B bloqueia esperando A sair!', regA: 9, regB: 'espera', mem: 9 },
    { who: 'Thread A', op: 'UP(mutex) → libera trava e acorda B', regA: 9, regB: 'pronta', mem: 9 },
    { who: 'Thread B', op: 'LOAD(9) → SUB(8) → STORE(8) → UP(mutex)', regA: 9, regB: 8, mem: '8 ✅' }
  ];

  container.innerHTML = `
    <div class="lab-panel stack-md">
      <h3 style="margin:0">Laboratório de Concorrência: Condição de Corrida &amp; Banqueiro</h3>
      <div class="grid-2">
        <div class="card stack-sm">
          <div class="row-between">
            <strong>1. Condição de Corrida ("Doses do Remédio")</strong>
            <label class="badge"><input type="checkbox" id="race-mutex"> Proteger com Mutex</label>
          </div>
          <div class="row-gap-sm">
            <button class="btn btn-primary btn-sm" id="race-next">Próximo Passo</button>
            <button class="btn btn-secondary btn-sm" id="race-reset">Reiniciar</button>
          </div>
          <div id="race-view"></div>
        </div>

        <div class="card stack-sm">
          <strong>2. Algoritmo do Banqueiro (Ex. 3: 12 conexões)</strong>
          <div class="lab-controls">
            <div class="field"><label>Processo pedindo</label><select id="bnk-proc"><option value="">Estado inicial (0 extra)</option><option value="P3">P3 pede +1 (Ex. 3b)</option><option value="P2">P2 pede +1</option><option value="P1">P1 pede +2</option></select></div>
            <button class="btn btn-primary btn-sm" id="bnk-run">Avaliar Segurança</button>
          </div>
          <div id="bnk-out" class="stack-sm"></div>
        </div>
      </div>
    </div>
  `;

  const $ = id => container.querySelector('#' + id);
  function renderRace() {
    const trace = raceProtected ? raceTraceSafe : raceTraceUnsafe;
    const cur = trace[Math.min(raceStep, trace.length - 1)];
    $('race-view').innerHTML = `
      <div class="math-block">Passo ${raceStep}/${trace.length - 1}: <strong>${cur.who}</strong><br>${cur.op}</div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Reg A</th><th>Reg B</th><th>RAM (restantes)</th></tr></thead><tbody><tr><td>${cur.regA}</td><td>${cur.regB}</td><td><strong>${cur.mem}</strong></td></tr></tbody></table></div>
    `;
  }
  $('race-next').onclick = () => { raceStep = Math.min(5, raceStep + 1); renderRace(); };
  $('race-reset').onclick = () => { raceStep = 0; renderRace(); };
  $('race-mutex').onchange = e => { raceProtected = e.target.checked; raceStep = 0; renderRace(); };

  function renderBanker() {
    const procs = [
      { name: 'P1', max: 10, alloc: 5 },
      { name: 'P2', max: 4, alloc: 2 },
      { name: 'P3', max: 9, alloc: 2 }
    ];
    const sel = $('bnk-proc').value;
    const extra = sel === 'P3' ? { name: 'P3', amount: 1 } : sel === 'P2' ? { name: 'P2', amount: 1 } : sel === 'P1' ? { name: 'P1', amount: 2 } : null;
    const res = runBanker(12, procs, extra);
    $('bnk-out').innerHTML = `
      <div class="callout ${res.safe ? 'intuition' : 'trap'}">
        <div class="callout-title">${res.safe ? 'ESTADO SEGURO — Sequência: ' + res.order.join(' → ') : 'ESTADO INSEGURO — Pedido Negado!'}</div>
        <ul>${res.notes.map(n => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
      </div>
    `;
  }
  $('bnk-run').onclick = renderBanker;
  renderRace();
  renderBanker();
}

export function mountOsResources(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <h3 style="margin:0">Escalonamento (FIFO / SJF / Round-Robin) &amp; Paginação (FIFO vs. LRU)</h3>
      <div class="card stack-sm">
        <strong>1. Simulador de Escalonamento (Ex. 1 de S05: Backup=6, Alerta=2, Relatório=3)</strong>
        <div class="lab-controls">
          <div class="field"><label>Política</label><select id="sch-pol"><option value="RR">Round-Robin</option><option value="FIFO">FIFO</option><option value="SJF">SJF</option></select></div>
          <div class="field"><label>Fatia (quantum)</label><input type="number" id="sch-q" value="1" min="1" max="10"></div>
          <button class="btn btn-primary btn-sm" id="sch-run">Simular</button>
        </div>
        <div id="sch-out"></div>
      </div>

      <div class="card stack-sm">
        <strong>2. Substituição de Páginas: FIFO vs. LRU (Ex. 2 de S05: 2 3 2 1 5 2 4 5 3 2 5 2)</strong>
        <div class="lab-controls">
          <div class="field" style="flex:1"><label>Cadeia de referências</label><input type="text" id="pg-refs" value="2 3 2 1 5 2 4 5 3 2 5 2"></div>
          <div class="field"><label>Frames</label><input type="number" id="pg-frames" value="3" min="2" max="6"></div>
          <button class="btn btn-primary btn-sm" id="pg-run">Comparar FIFO × LRU</button>
        </div>
        <div id="pg-out"></div>
      </div>
    </div>
  `;

  const $ = id => container.querySelector('#' + id);
  const colors = { Backup: '#3b82f6', Alerta: '#10b981', 'Relatório': '#f59e0b' };

  function updateSched() {
    const tasks = [{ name: 'Backup', burst: 6 }, { name: 'Alerta', burst: 2 }, { name: 'Relatório', burst: 3 }];
    const pol = $('sch-pol').value;
    const q = Number($('sch-q').value) || 1;
    const res = simulateScheduling(tasks, pol, q);
    const blocks = res.timeline.map(seg => {
      const w = (seg.end - seg.start) * 32;
      return `<div style="min-width:${w}px;background:${colors[seg.name]};color:#fff;padding:6px 4px;border-radius:6px;text-align:center;font-size:0.76rem;font-weight:700">${seg.name}<br><small>${seg.start}–${seg.end}</small></div>`;
    }).join('');
    $('sch-out').innerHTML = `
      <div style="display:flex;gap:4px;overflow-x:auto;padding:8px 0">${blocks}</div>
      <div class="math-block">Trocas de contexto: <strong>${res.contextSwitches}</strong> &nbsp;|&nbsp; Espera média: <strong>${res.avgWait.toFixed(2)}</strong> &nbsp;|&nbsp; Alerta termina em <strong>t = ${res.waits.find(w => w.name === 'Alerta').finish}</strong></div>
    `;
  }

  function updatePages() {
    const refs = $('pg-refs').value.trim().split(/[\s,]+/).map(Number).filter(n => !Number.isNaN(n));
    const k = Math.max(2, Math.min(6, Number($('pg-frames').value) || 3));
    const fifo = simulatePaging(refs, k, 'FIFO');
    const lru = simulatePaging(refs, k, 'LRU');
    const hdr = refs.map((r, i) => `<th>#${i + 1}<br>${r}</th>`).join('');
    const rowF = fifo.steps.map(s => `<td style="background:${s.hit ? 'var(--success-soft)' : 'var(--danger-soft)'}">${s.hit ? 'H' : 'F'}<br><small>[${s.snapshot.join(',')}]</small></td>`).join('');
    const rowL = lru.steps.map((s, i) => {
      const diff = s.hit && !fifo.steps[i].hit;
      return `<td style="background:${s.hit ? 'var(--success-soft)' : 'var(--danger-soft)'};${diff ? 'outline:2px solid var(--warn)' : ''}">${s.hit ? 'H' : 'F'}<br><small>[${s.snapshot.join(',')}]</small></td>`;
    }).join('');
    $('pg-out').innerHTML = `
      <div class="math-block">FIFO: <strong>${fifo.faults} faltas</strong> (${fifo.hits} acertos) &nbsp;|&nbsp; LRU: <strong>${lru.faults} faltas</strong> (${lru.hits} acertos) <small class="muted">(borda dourada = LRU acertou onde FIFO errou)</small></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Política</th>${hdr}</tr></thead><tbody><tr><td><strong>FIFO</strong></td>${rowF}</tr><tr><td><strong>LRU</strong></td>${rowL}</tr></tbody></table></div>
    `;
  }

  $('sch-run').onclick = updateSched;
  $('sch-pol').onchange = updateSched;
  $('pg-run').onclick = updatePages;
  updateSched();
  updatePages();
}
