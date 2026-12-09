// Galeria Central de Todos os Laboratorios Interativos
import { LABS, getLab } from '../labs/lab-registry.js';
import { getSubject } from '../data/index.js';
import { studyState } from '../state.js';
import { escapeHtml } from '../utils.js';

export function renderLabsHubView(container, selectedLabId = null) {
  if (selectedLabId) {
    const lab = getLab(selectedLabId);
    if (lab) {
      const subj = getSubject(lab.subjectId);
      studyState.markLabVisited(lab.id);
      container.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <a href="#/labs" class="btn btn-secondary btn-sm">← Todos os Laboratórios</a>
            ${subj ? `<span class="badge" style="background:${subj.color}22;color:${subj.color}">${escapeHtml(subj.name)}</span>` : ''}
          </div>
          <div id="lab-mount-target"></div>
        </div>
      `;
      lab.mount(container.querySelector('#lab-mount-target'));
      return;
    }
  }

  container.innerHTML = `
    <div class="stack-lg">
      <div class="card">
        <h1 style="margin:0 0 6px;font-size:1.5rem">Laboratórios Interativos CC08</h1>
        <p class="muted" style="margin:0">Simuladores práticos para experimentar os algoritmos, arquiteturas, cifras e circuitos diretamente no navegador — com os exemplos exatos das aulas e liberdade para testar hipóteses.</p>
      </div>
      <div class="grid-3">
        ${LABS.map(lab => {
          const subj = getSubject(lab.subjectId);
          const visited = studyState.data.labsVisited[lab.id];
          return `
            <div class="card subject-card">
              <div class="row-between">
                <span class="badge" style="background:${subj?.color || '#3b82f6'}22;color:${subj?.color || '#3b82f6'}">${escapeHtml(subj?.name || '')}</span>
                ${visited ? '<span class="badge success">Praticado ✓</span>' : ''}
              </div>
              <h3 style="margin:0;font-size:1.06rem">${escapeHtml(lab.title)}</h3>
              <p class="muted" style="margin:0;font-size:0.85rem;flex:1">${escapeHtml(lab.description)}</p>
              <a href="#/labs/${lab.id}" class="btn btn-primary btn-sm">Abrir Laboratório →</a>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
