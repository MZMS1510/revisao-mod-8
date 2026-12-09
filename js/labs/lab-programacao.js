// Laboratorios interativos de Programacao: AFD/AFN passo a passo + Pipeline Compilador Completo (Lexer -> Parser -> AST SVG -> RPN -> 3-Enderecos Python)
import { escapeHtml } from '../utils.js';

export const AUTOMATA_PRESETS = {
  afn_sub: {
    name: 'AFN: Contém "11" ou "101" (M6-Intro-AFND)',
    type: 'AFN',
    q0: 'q1',
    F: ['q4'],
    sample: '010110',
    delta: {
      q1: { '0': ['q1'], '1': ['q1', 'q2'] },
      q2: { '0': ['q3'], 'ε': ['q3'] },
      q3: { '1': ['q4'] },
      q4: { '0': ['q4'], '1': ['q4'] }
    }
  },
  afd_ab: {
    name: 'AFD: {aⁿbᵐ | n,m ≥ 1} com trap state q3',
    type: 'AFD',
    q0: 'q0',
    F: ['q2'],
    sample: 'aaabb',
    delta: {
      q0: { a: ['q1'], b: ['q3'] },
      q1: { a: ['q1'], b: ['q2'] },
      q2: { a: ['q3'], b: ['q2'] },
      q3: { a: ['q3'], b: ['q3'] }
    }
  },
  afd_end0: {
    name: 'AFD: Binários terminando em 0',
    type: 'AFD',
    q0: 'q0',
    F: ['q1'],
    sample: '1010',
    delta: {
      q0: { '0': ['q1'], '1': ['q0'] },
      q1: { '0': ['q1'], '1': ['q0'] }
    }
  }
};

function epsilonClosure(delta, states) {
  const stack = [...states];
  const visited = new Set(states);
  while (stack.length) {
    const s = stack.pop();
    const eps = (delta[s] && delta[s]['ε']) || [];
    for (const nxt of eps) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        stack.push(nxt);
      }
    }
  }
  return Array.from(visited).sort();
}

export function simulateAutomaton(presetKey, inputStr) {
  const spec = AUTOMATA_PRESETS[presetKey];
  let current = epsilonClosure(spec.delta, [spec.q0]);
  const trace = [{ pos: 0, char: 'início (ε-fecho)', states: [...current] }];

  for (let i = 0; i < inputStr.length; i++) {
    const ch = inputStr[i];
    const nextRaw = new Set();
    for (const st of current) {
      const targets = (spec.delta[st] && spec.delta[st][ch]) || [];
      targets.forEach(t => nextRaw.add(t));
    }
    current = epsilonClosure(spec.delta, Array.from(nextRaw));
    trace.push({ pos: i + 1, char: ch, states: [...current] });
  }
  const accepted = current.some(s => spec.F.includes(s));
  return { accepted, finalStates: current, trace };
}

// ============================================================================
// Compilador de Expressoes / Q?JO! (Lexer -> Parser -> AST -> RPN -> TAC)
// ============================================================================
export function tokenizeExpr(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9]/.test(ch)) {
      let num = '';
      while (i < src.length && /[0-9]/.test(src[i])) num += src[i++];
      tokens.push({ tipo: 'INTEIRO', valor: num });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < src.length && /[a-zA-Z0-9_]/.test(src[i])) id += src[i++];
      if (id === 'verdadeiro' || id === 'falso') tokens.push({ tipo: 'LOGICO', valor: id });
      else tokens.push({ tipo: 'ID', valor: id });
      continue;
    }
    const two = src.slice(i, i + 2);
    if (['==', '&&', '||', '>=', '<=', '!='].includes(two)) {
      tokens.push({ tipo: two === '==' || two === '>=' || two === '<=' || two === '!=' ? 'OPREL' : 'OPLOG', valor: two });
      i += 2;
      continue;
    }
    if ('+-'.includes(ch)) tokens.push({ tipo: 'OPSUM', valor: ch });
    else if ('*/%'.includes(ch)) tokens.push({ tipo: 'OPMUL', valor: ch });
    else if (ch === '^') tokens.push({ tipo: 'OPPOW', valor: ch });
    else if ('><'.includes(ch)) tokens.push({ tipo: 'OPREL', valor: ch });
    else if (ch === '(') tokens.push({ tipo: 'ABREPAR', valor: '(' });
    else if (ch === ')') tokens.push({ tipo: 'FECHAPAR', valor: ')' });
    else throw new Error(`Erro léxico: símbolo inválido "${ch}" na posição ${i}`);
    i++;
  }
  tokens.push({ tipo: 'EOF', valor: 'EOF' });
  return tokens;
}

export function parseExprToAST(src) {
  const tokens = tokenizeExpr(src);
  let idx = 0;
  const cur = () => tokens[idx];
  const match = (tipo) => {
    const t = cur();
    if (t.tipo !== tipo) throw new Error(`Erro sintático: esperava ${tipo}, obteve ${t.tipo} ("${t.valor}")`);
    idx++;
    return t;
  };

  function logicOr() {
    let esq = relExpr();
    while (cur().tipo === 'OPLOG') {
      const op = match('OPLOG').valor;
      const dir = relExpr();
      esq = { kind: 'NoInterno', op, esq, dir };
    }
    return esq;
  }
  function relExpr() {
    let esq = expr();
    while (cur().tipo === 'OPREL') {
      const op = match('OPREL').valor;
      const dir = expr();
      esq = { kind: 'NoInterno', op, esq, dir };
    }
    return esq;
  }
  // Associatividade a esquerda exatamente como expr() + expr2(esq) da Aula 06
  function expr() {
    return expr2(term());
  }
  function expr2(esq) {
    if (cur().tipo === 'OPSUM') {
      const op = match('OPSUM').valor;
      const dir = term();
      return expr2({ kind: 'NoInterno', op, esq, dir });
    }
    return esq;
  }
  function term() {
    return term2(powTerm());
  }
  function term2(esq) {
    if (cur().tipo === 'OPMUL') {
      const op = match('OPMUL').valor;
      const dir = powTerm();
      return term2({ kind: 'NoInterno', op, esq, dir });
    }
    return esq;
  }
  // Associatividade a direita exatamente como powTerm() da Aula 06
  function powTerm() {
    const esq = factor();
    if (cur().tipo === 'OPPOW') {
      const op = match('OPPOW').valor;
      const dir = powTerm();
      return { kind: 'NoInterno', op, esq, dir };
    }
    return esq;
  }
  function factor() {
    if (cur().tipo === 'ABREPAR') {
      match('ABREPAR');
      const inner = logicOr();
      match('FECHAPAR');
      return inner;
    }
    if (cur().tipo === 'INTEIRO' || cur().tipo === 'ID' || cur().tipo === 'LOGICO') {
      const t = match(cur().tipo);
      return { kind: 'NoFolha', tipo: t.tipo, valor: t.valor };
    }
    throw new Error(`Erro sintático próximo a "${cur().valor}"`);
  }

  const ast = logicOr();
  match('EOF');
  return { tokens, ast };
}

export function astToRPN(node) {
  if (node.kind === 'NoFolha') return [node.valor];
  return [...astToRPN(node.esq), ...astToRPN(node.dir), node.op];
}

export function compileExpressionToTAC(src) {
  const { tokens, ast } = parseExprToAST(src);
  const rpn = astToRPN(ast);
  const lines = [];
  let tempCount = 0;

  function gen(node) {
    if (node.kind === 'NoFolha') {
      if (node.tipo === 'LOGICO') return node.valor === 'verdadeiro' ? 'True' : 'False';
      return node.valor;
    }
    const e = gen(node.esq);
    const d = gen(node.dir);
    tempCount += 1;
    const t = `_TEMP${tempCount}`;
    if (node.op === '/') lines.push(`${t} = int(${e} / ${d})`);
    else if (node.op === '^') lines.push(`${t} = ${e} ** ${d}`);
    else if (node.op === '&&') lines.push(`${t} = ${e} and ${d}`);
    else if (node.op === '||') lines.push(`${t} = ${e} or ${d}`);
    else lines.push(`${t} = ${e} ${node.op} ${d}`);
    return t;
  }

  const finalRef = gen(ast);
  lines.push(`resultado = ${finalRef}`);
  return { tokens, ast, rpn: rpn.join(' '), tacLines: lines };
}

function renderAstSvg(ast) {
  let leafX = 0;
  function layout(node, depth = 0) {
    if (node.kind === 'NoFolha') {
      const x = 42 + leafX * 72;
      leafX++;
      return { node, x, y: 28 + depth * 56, children: [] };
    }
    const left = layout(node.esq, depth + 1);
    const right = layout(node.dir, depth + 1);
    return { node, x: (left.x + right.x) / 2, y: 28 + depth * 56, children: [left, right] };
  }
  const root = layout(ast);
  const width = Math.max(320, leafX * 72 + 40);
  let maxY = 100;
  const edges = [];
  const nodes = [];
  function walk(item) {
    maxY = Math.max(maxY, item.y + 34);
    for (const ch of item.children) {
      edges.push(`<line x1="${item.x}" y1="${item.y}" x2="${ch.x}" y2="${ch.y}" stroke="#64748b" stroke-width="2"/>`);
      walk(ch);
    }
    const isLeaf = item.node.kind === 'NoFolha';
    const label = isLeaf ? item.node.valor : item.node.op;
    nodes.push(`
      <g>
        <circle cx="${item.x}" cy="${item.y}" r="18" fill="${isLeaf ? '#1e293b' : '#3b82f6'}" stroke="${isLeaf ? '#34d399' : '#93c5fd'}" stroke-width="2"/>
        <text x="${item.x}" y="${item.y + 4}" text-anchor="middle" fill="#fff" font-size="12" font-family="monospace" font-weight="bold">${escapeHtml(label)}</text>
      </g>
    `);
  }
  walk(root);
  return `<svg viewBox="0 0 ${width} ${maxY}" style="width:100%;max-height:280px;background:var(--bg-surface-2);border-radius:8px">${edges.join('')}${nodes.join('')}</svg>`;
}

export function mountAutomataLab(container) {
  let stepIdx = 0;
  let sim = null;
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Simulador Passo a Passo de AFD &amp; AFN (com ε-fecho)</h3>
          <small class="muted">Veja múltiplos ramos ativos simultaneamente no AFN ou o estado de erro (trap state) no AFD.</small>
        </div>
      </div>
      <div class="lab-controls">
        <div class="field" style="flex:1"><label>Autômato da Aula</label>
          <select id="aut-preset">${Object.entries(AUTOMATA_PRESETS).map(([k, v]) => `<option value="${k}">${escapeHtml(v.name)}</option>`).join('')}</select>
        </div>
        <div class="field"><label>Cadeia de entrada</label><input type="text" id="aut-input" value="010110"></div>
        <button class="btn btn-primary btn-sm" id="aut-run">Carregar</button>
        <button class="btn btn-secondary btn-sm" id="aut-step">Avançar 1 símbolo</button>
      </div>
      <div id="aut-out" class="stack-sm"></div>
    </div>
  `;
  const $ = id => container.querySelector('#' + id);

  function load(resetSample = false) {
    const key = $('aut-preset').value || 'afn_sub';
    if (resetSample) $('aut-input').value = AUTOMATA_PRESETS[key].sample;
    sim = simulateAutomaton(key, $('aut-input').value || '');
    stepIdx = 0;
    render();
  }

  function render() {
    const key = $('aut-preset').value || 'afn_sub';
    const spec = AUTOMATA_PRESETS[key];
    const cur = sim.trace[stepIdx];
    const chars = $('aut-input').value.split('');
    const tape = chars.map((c, idx) => `<span class="gantt-cell" style="background:${idx < stepIdx ? 'var(--accent-soft)' : 'var(--bg-surface-2)'};border-color:${idx === stepIdx ? 'var(--warn)' : 'var(--border)'}">${escapeHtml(c)}</span>`).join('');
    const rows = Object.entries(spec.delta).map(([st, map]) => {
      const isActive = cur.states.includes(st);
      const isFinal = spec.F.includes(st);
      const trans = Object.entries(map).map(([sym, dst]) => `<code>${sym} → {${dst.join(',')}}</code>`).join(' &nbsp; ');
      return `<tr style="${isActive ? 'background:var(--accent-soft)' : ''}"><td><strong>${st}${isFinal ? ' ⭐' : ''}</strong></td><td>${trans}</td><td>${isActive ? '<span class="badge accent">ATIVO</span>' : ''}</td></tr>`;
    }).join('');

    const finished = stepIdx === sim.trace.length - 1;
    $('aut-out').innerHTML = `
      <div class="row-gap-sm"><strong>Fita:</strong> ${tape || '<span class="muted">ε (vazia)</span>'}</div>
      <div class="math-block">Passo ${stepIdx}/${sim.trace.length - 1} (${escapeHtml(cur.char)}) → Estados ativos: <strong>{ ${cur.states.join(', ') || '∅'} }</strong>${finished ? (sim.accepted ? ' &nbsp; <span class="badge success">ACEITA</span>' : ' &nbsp; <span class="badge danger">REJEITA</span>') : ''}</div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Estado (⭐ = Final)</th><th>Transições</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>
    `;
  }

  $('aut-preset').onchange = () => load(true);
  $('aut-run').onclick = () => load(false);
  $('aut-step').onclick = () => { if (sim && stepIdx < sim.trace.length - 1) { stepIdx++; render(); } };
  load(true);
}

export function mountCompilerLab(container) {
  container.innerHTML = `
    <div class="lab-panel stack-md">
      <div class="row-between">
        <div>
          <h3 style="margin:0">Compilador Interativo (Léxico → AST → RPN → Python 3 Endereços)</h3>
          <small class="muted">Implementação fiel ao curso do Prof. Resina: <code>expr2(esq)</code> esquerda-associativo, <code>powTerm()</code> direita-associativo e <code>int(esq / dir)</code>.</small>
        </div>
        <div class="row-gap-sm">
          <button class="btn btn-secondary btn-xs comp-pre" data-exp="2 * 3 + 4 * 5 - 1">Ex.1 Slides</button>
          <button class="btn btn-secondary btn-xs comp-pre" data-exp="2 + 3 - 4">2 + 3 - 4</button>
          <button class="btn btn-secondary btn-xs comp-pre" data-exp="2 ^ 3 ^ 4">2 ^ 3 ^ 4</button>
          <button class="btn btn-secondary btn-xs comp-pre" data-exp="b % c == 0">Q?JO! b % c == 0</button>
        </div>
      </div>
      <div class="lab-controls">
        <div class="field" style="flex:1"><label>Expressão fonte</label><input type="text" id="comp-src" value="2 * 3 + 4 * 5 - 1"></div>
        <button class="btn btn-primary btn-sm" id="comp-run">Compilar</button>
      </div>
      <div id="comp-out" class="stack-md"></div>
    </div>
  `;
  const $ = id => container.querySelector('#' + id);

  function compile() {
    try {
      const res = compileExpressionToTAC($('comp-src').value);
      const tokBadges = res.tokens.map(t => `<span class="badge">${t.tipo}: ${escapeHtml(t.valor)}</span>`).join(' ');
      $('comp-out').innerHTML = `
        <div><strong>1. Tokens (Análise Léxica):</strong><div class="row-gap-sm" style="margin-top:6px">${tokBadges}</div></div>
        <div><strong>2. AST Visual (Análise Sintática):</strong><div style="margin-top:6px">${renderAstSvg(res.ast)}</div></div>
        <div class="grid-2">
          <div><strong>3. RPN (Pós-Ordem):</strong><div class="math-block">${escapeHtml(res.rpn)}</div></div>
          <div><strong>4. Código Python 3 Endereços (transpilador_qjo_python.py):</strong><div class="code-box"><pre><code>${escapeHtml(res.tacLines.join('\n'))}</code></pre></div></div>
        </div>
      `;
    } catch (err) {
      $('comp-out').innerHTML = `<div class="callout trap"><div class="callout-title">Erro de Compilação</div><p>${escapeHtml(err.message)}</p></div>`;
    }
  }

  container.querySelectorAll('.comp-pre').forEach(b => b.onclick = () => { $('comp-src').value = b.dataset.exp; compile(); });
  $('comp-run').onclick = compile;
  compile();
}
