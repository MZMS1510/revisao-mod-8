// Utilitarios de UI, icones SVG e renderizador de blocos pedagogicos

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function encodeMaterialUrl(relPath) {
  return '/materiais/' + relPath.split('/').map(seg => encodeURIComponent(seg)).join('/');
}

const ICONS = {
  home: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
  flask: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>',
  cards: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v14"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  folder: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
};

export function iconSvg(name) {
  return ICONS[name] || '';
}

export function applyIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => {
    const name = el.getAttribute('data-icon');
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
}

const CALLOUT_LABELS = {
  intuition: 'Intuição & Ideia Central',
  formula: 'Definição Formal & Fórmula',
  memorize: 'Memorize para a Prova',
  trap: 'Armadilha Clássica de Prova',
  project: 'Conexão com o Projeto FOFITO / FMUSP'
};

export function renderBlock(block, state) {
  switch (block.type) {
    case 'text':
      return `<div class="prose">${block.html}</div>`;

    case 'callout': {
      const variant = block.variant || 'intuition';
      const title = block.title || CALLOUT_LABELS[variant] || 'Nota';
      return `
        <div class="callout ${escapeHtml(variant)}">
          <div class="callout-title">${escapeHtml(title)}</div>
          <div class="prose">${block.html}</div>
        </div>
      `;
    }

    case 'table': {
      const headers = (block.headers || []).map(h => `<th>${h}</th>`).join('');
      const rows = (block.rows || []).map(row =>
        `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`
      ).join('');
      return `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    case 'code':
      return `
        <div class="code-box">
          <div class="code-header">
            <span>${escapeHtml(block.lang || 'código')}</span>
            ${block.caption ? `<span>${escapeHtml(block.caption)}</span>` : ''}
          </div>
          <pre><code>${escapeHtml(block.code)}</code></pre>
        </div>
      `;

    case 'steps':
      return `
        <div class="steps-list">
          ${(block.items || []).map((item, idx) => `
            <div class="step-item">
              <span class="step-num">${idx + 1}</span>
              <div class="prose">${item}</div>
            </div>
          `).join('')}
        </div>
      `;

    case 'diagram':
      return `<div class="card" style="margin:14px 0">${block.svg || block.html || ''}</div>`;

    case 'checkpoint':
      return renderCheckpoint(block, state);

    default:
      return '';
  }
}

export function renderCheckpoint(cp, state) {
  const saved = state.getCheckpoint(cp.id);
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const optsHtml = cp.options.map((opt, idx) => {
    let cls = 'option-btn';
    if (saved) {
      if (idx === cp.correct) cls += ' correct';
      else if (idx === saved.selected && !saved.correct) cls += ' wrong';
    }
    return `
      <button class="${cls}" data-cp-id="${escapeHtml(cp.id)}" data-opt-idx="${idx}" ${saved ? 'disabled' : ''}>
        <span class="option-letter">${letters[idx] || idx + 1}</span>
        <span>${opt}</span>
      </button>
    `;
  }).join('');

  let feedbackHtml = '';
  if (saved) {
    const note = cp.optionNotes && cp.optionNotes[saved.selected] ? `<p><strong>Sobre sua escolha:</strong> ${cp.optionNotes[saved.selected]}</p>` : '';
    feedbackHtml = `
      <div class="feedback-box ${saved.correct ? 'ok' : 'err'}">
        <strong>${saved.correct ? 'Correto!' : 'Quase lá — reveja o raciocínio:'}</strong>
        ${note}
        <p style="margin:6px 0 0">${cp.explanation}</p>
        <button class="btn btn-ghost btn-xs" style="margin-top:8px" data-cp-retry="${escapeHtml(cp.id)}">Tentar novamente</button>
      </div>
    `;
  }

  return `
    <div class="checkpoint-card" id="cp-${escapeHtml(cp.id)}">
      <div class="cp-badge">Checkpoint de Aprendizagem</div>
      <div class="prose"><strong>${cp.prompt}</strong></div>
      <div class="options-list">${optsHtml}</div>
      ${feedbackHtml}
    </div>
  `;
}
