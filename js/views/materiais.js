// Biblioteca Completa de Materiais Originais + Autoestudos Extras (YouTube/Artigos) + Folha de Revisao de Vespera
import { SUBJECTS, getAllMaterials, FORMULA_SHEET } from '../data/index.js';
import { EXTRA_STUDIES } from '../data/autoestudos.js';
import { studyState } from '../state.js';
import { escapeHtml, encodeMaterialUrl } from '../utils.js';

export function renderMaterialsView(container, initialTab = 'files') {
  let tab = initialTab; // 'files' | 'extras' | 'sheet'
  let typeFilter = 'all';
  let subjFilter = 'all';
  let extraKindFilter = 'all';

  function render() {
    const all = getAllMaterials();
    const filtered = all.filter(m =>
      (typeFilter === 'all' || m.type === typeFilter) &&
      (subjFilter === 'all' || m.subjectId === subjFilter)
    );
    const doneExtrasCount = EXTRA_STUDIES.filter(e => studyState.isExtraDone(e.id)).length;

    container.innerHTML = `
      <div class="stack-md">
        <div class="card row-between no-print">
          <div>
            <h1 style="margin:0;font-size:1.45rem">Materiais, Autoestudos &amp; Resumão de Véspera</h1>
            <small class="muted">Arquivos originais da turma (${all.length}), curadoria extra de YouTube/artigos/normas (${EXTRA_STUDIES.length}) e folha imprimível.</small>
          </div>
          <div class="tabs" style="border:0">
            <button class="tab-btn ${tab === 'files' ? 'active' : ''}" data-t="files">Arquivos &amp; Vídeos (${all.length})</button>
            <button class="tab-btn ${tab === 'extras' ? 'active' : ''}" data-t="extras">Autoestudos Extras (${doneExtrasCount}/${EXTRA_STUDIES.length})</button>
            <button class="tab-btn ${tab === 'sheet' ? 'active' : ''}" data-t="sheet">Folha de Revisão Rápida</button>
          </div>
        </div>
        <div id="mat-body"></div>
      </div>
    `;

    container.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
    const body = container.querySelector('#mat-body');

    if (tab === 'sheet') {
      body.innerHTML = `
        <div class="stack-md">
          <div class="row-between no-print">
            <span class="muted">Resumo de alta densidade para revisão de véspera de prova.</span>
            <button class="btn btn-primary btn-sm" id="btn-print-sheet">Imprimir / Salvar PDF</button>
          </div>
          <div class="grid-2">
            ${FORMULA_SHEET.map(sec => `
              <div class="card stack-sm" style="border-top:3px solid ${sec.color}">
                <h3 style="margin:0;font-size:1.05rem">${escapeHtml(sec.subject)}</h3>
                <ul style="margin:4px 0 0;padding-left:18px;font-size:0.86rem;color:var(--text-secondary)">
                  ${sec.items.map(it => `<li style="margin-bottom:6px">${it}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      body.querySelector('#btn-print-sheet').onclick = () => window.print();
      return;
    }

    if (tab === 'extras') {
      const kinds = ['YouTube', 'Artigo / Norma', 'Documentação', 'Livro / Curso'];
      const filteredExtras = EXTRA_STUDIES.filter(e =>
        (subjFilter === 'all' || e.subjectId === subjFilter) &&
        (extraKindFilter === 'all' || e.kind === extraKindFilter)
      );

      body.innerHTML = `
        <div class="stack-md">
          <div class="lab-controls">
            <div class="field"><label>Tipo de recurso</label>
              <select id="ext-kind">
                <option value="all">Todos (${EXTRA_STUDIES.length})</option>
                ${kinds.map(k => `<option value="${escapeHtml(k)}" ${extraKindFilter === k ? 'selected' : ''}>${escapeHtml(k)} (${EXTRA_STUDIES.filter(x => x.kind === k).length})</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>Matéria</label>
              <select id="ext-subj">
                <option value="all">Todas</option>
                ${SUBJECTS.map(s => `<option value="${s.id}" ${subjFilter === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>
            <div style="margin-left:auto;min-width:190px">
              <div class="row-between" style="font-size:0.78rem"><span>Autoestudos concluídos</span><strong>${doneExtrasCount}/${EXTRA_STUDIES.length}</strong></div>
              <div class="progress-track" style="margin-top:4px"><div class="progress-fill" style="width:${Math.round((doneExtrasCount / EXTRA_STUDIES.length) * 100)}%"></div></div>
            </div>
          </div>

          <div class="grid-2">
            ${filteredExtras.map(item => {
              const subj = SUBJECTS.find(s => s.id === item.subjectId);
              const done = studyState.isExtraDone(item.id);
              const badgeCls = item.kind === 'YouTube' ? 'danger' : item.kind === 'Artigo / Norma' ? 'purple' : item.kind === 'Documentação' ? 'accent' : 'warn';
              return `
                <div class="card extra-card ${done ? 'done' : ''}" style="border-left-color:${done ? 'var(--success)' : (subj?.color || 'var(--accent)')}">
                  <div class="row-between">
                    <div class="row-gap-sm">
                      <span class="badge ${badgeCls}">${escapeHtml(item.kind)}</span>
                      <span class="badge" style="background:${subj?.color || '#3b82f6'}22;color:${subj?.color || '#3b82f6'}">${escapeHtml(subj?.name || '')}</span>
                    </div>
                    <button class="btn ${done ? 'btn-success' : 'btn-ghost'} btn-xs ext-toggle" data-ext-id="${escapeHtml(item.id)}">${done ? 'Estudado ✓' : 'Marcar lido/visto'}</button>
                  </div>
                  <div>
                    <h3 style="margin:0 0 2px;font-size:1.02rem">${escapeHtml(item.title)}</h3>
                    <small class="muted">${escapeHtml(item.source)}</small>
                  </div>
                  <p class="muted" style="margin:0;font-size:0.85rem;flex:1">${escapeHtml(item.description)}</p>
                  <div class="row-between" style="margin-top:4px">
                    <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">Abrir recurso externo ↗</a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      body.querySelector('#ext-kind').onchange = e => { extraKindFilter = e.target.value; render(); };
      body.querySelector('#ext-subj').onchange = e => { subjFilter = e.target.value; render(); };
      body.querySelectorAll('.ext-toggle').forEach(btn => {
        btn.onclick = () => { studyState.toggleExtraDone(btn.dataset.extId); render(); };
      });
      return;
    }

    body.innerHTML = `
      <div class="stack-md">
        <div class="lab-controls">
          <div class="field"><label>Tipo de mídia</label>
            <select id="mat-type">
              <option value="all">Todos (${all.length})</option>
              <option value="pdf" ${typeFilter === 'pdf' ? 'selected' : ''}>PDFs (${all.filter(m => m.type === 'pdf').length})</option>
              <option value="video" ${typeFilter === 'video' ? 'selected' : ''}>Vídeos MP4 (${all.filter(m => m.type === 'video').length})</option>
              <option value="code" ${typeFilter === 'code' ? 'selected' : ''}>Códigos &amp; Notebooks (${all.filter(m => m.type === 'code').length})</option>
              <option value="html" ${typeFilter === 'html' ? 'selected' : ''}>Apps HTML Interativos (${all.filter(m => m.type === 'html').length})</option>
            </select>
          </div>
          <div class="field"><label>Matéria</label>
            <select id="mat-subj">
              <option value="all">Todas</option>
              ${SUBJECTS.map(s => `<option value="${s.id}" ${subjFilter === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="card table-wrap">
          <table class="data-table">
            <thead><tr><th>Matéria</th><th>Tipo</th><th>Título / Arquivo</th><th>Ação</th></tr></thead>
            <tbody>
              ${filtered.map((m, idx) => `
                <tr>
                  <td><span class="badge" style="background:${m.subjectColor}22;color:${m.subjectColor}">${escapeHtml(m.subjectName)}</span></td>
                  <td><code>${m.type.toUpperCase()}</code></td>
                  <td><strong>${escapeHtml(m.title)}</strong><br><small class="muted">${escapeHtml(m.path)}</small></td>
                  <td style="white-space:nowrap">
                    ${m.type === 'video'
                      ? `<button class="btn btn-primary btn-xs mat-play" data-idx="${idx}">▶ Assistir MP4</button>`
                      : `<a class="btn btn-secondary btn-xs" href="${encodeMaterialUrl(m.path)}" target="_blank" rel="noopener">Abrir ↗</a>`
                    }
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    body.querySelector('#mat-type').onchange = e => { typeFilter = e.target.value; render(); };
    body.querySelector('#mat-subj').onchange = e => { subjFilter = e.target.value; render(); };
    body.querySelectorAll('.mat-play').forEach(btn => {
      btn.onclick = () => {
        const m = filtered[Number(btn.dataset.idx)];
        if (window.__cc08OpenMediaModal) window.__cc08OpenMediaModal(m);
      };
    });
  }

  render();
}
