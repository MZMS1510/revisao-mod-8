// View de Flashcards com Algoritmo de Revisao Espacada SM-2
import { SUBJECTS, getAllFlashcards } from '../data/index.js';
import { studyState } from '../state.js';
import { escapeHtml } from '../utils.js';

export function renderFlashcardsView(container) {
  let subjectFilter = 'all';
  let onlyDue = true;

  function render() {
    const all = getAllFlashcards();
    const bySubj = subjectFilter === 'all' ? all : all.filter(c => c.subjectId === subjectFilter);
    const list = onlyDue ? studyState.getDueFlashcards(bySubj) : bySubj;

    container.innerHTML = `
      <div class="stack-md">
        <div class="card row-between">
          <div>
            <h1 style="margin:0;font-size:1.4rem">Revisão Espaçada (SM-2)</h1>
            <small class="muted">Vire o card tentando responder em voz alta antes de conferir. Classifique sua lembrança para agendar a próxima revisão.</small>
          </div>
          <div class="row-gap-sm">
            <select id="fc-subj" style="background:var(--bg-surface-2);color:var(--text-primary);border:1px solid var(--border);border-radius:8px;padding:7px 10px">
              <option value="all">Todas as matérias (${all.length})</option>
              ${SUBJECTS.map(s => `<option value="${s.id}" ${subjectFilter === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
            </select>
            <label class="badge" style="cursor:pointer"><input type="checkbox" id="fc-due" ${onlyDue ? 'checked' : ''}> Apenas vencidos</label>
          </div>
        </div>
        <div id="fc-stage"></div>
      </div>
    `;

    container.querySelector('#fc-subj').onchange = e => { subjectFilter = e.target.value; render(); };
    container.querySelector('#fc-due').onchange = e => { onlyDue = e.target.checked; render(); };
    renderFlashcardsSession(container.querySelector('#fc-stage'), { cards: list, showAllByDefault: !onlyDue, onReviewed: render });
  }
  render();
}

export function renderFlashcardsSession(container, { cards, title = '', showAllByDefault = false, onReviewed = null }) {
  let idx = 0;
  let flipped = false;

  function draw() {
    if (!cards.length) {
      container.innerHTML = `
        <div class="card" style="text-align:center;padding:34px">
          <h3 style="margin-top:0">Tudo revisado por enquanto!</h3>
          <p class="muted">Nenhum flashcard vencido neste filtro. Desmarque "Apenas vencidos" se quiser praticar livremente.</p>
        </div>
      `;
      return;
    }
    if (idx >= cards.length) idx = 0;
    const card = cards[idx];
    const rec = studyState.data.flashcards[card.id];

    container.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <div>${title ? `<strong>${escapeHtml(title)}</strong>` : `<span class="badge" style="background:${card.subjectColor || 'var(--accent)'}22;color:${card.subjectColor || 'var(--accent)'}">${escapeHtml(card.subjectName || '')} · ${escapeHtml(card.lessonTitle || '')}</span>`}</div>
          <span class="badge">Card ${idx + 1} / ${cards.length} ${rec ? `· Reps: ${rec.reps}` : '· Novo'}</span>
        </div>

        <div class="flashcard-scene">
          <div class="flashcard-card ${flipped ? 'flipped' : ''}" id="fc-card-el" tabindex="0" role="button" aria-label="Virar flashcard">
            <div class="flashcard-face">
              <small class="muted" style="margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em">Pergunta (clique ou Espaço para virar)</small>
              <div style="font-size:1.15rem;font-weight:700">${escapeHtml(card.front)}</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <small class="muted" style="margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em">Resposta</small>
              <div style="font-size:1.03rem;color:var(--text-primary)">${escapeHtml(card.back)}</div>
            </div>
          </div>
        </div>

        <div class="row-gap-sm" style="justify-content:center">
          <button class="btn btn-secondary btn-sm" id="fc-prev">← Anterior</button>
          <button class="btn btn-primary btn-sm" id="fc-flip">${flipped ? 'Mostrar Pergunta' : 'Virar Resposta'}</button>
          <button class="btn btn-secondary btn-sm" id="fc-next">Pular →</button>
        </div>

        ${flipped ? `
          <div class="row-gap-sm" style="justify-content:center">
            <button class="btn btn-danger btn-sm fc-rate" data-q="1">1 · Esqueci (10 min)</button>
            <button class="btn btn-secondary btn-sm fc-rate" data-q="2">2 · Difícil (1 dia)</button>
            <button class="btn btn-primary btn-sm fc-rate" data-q="3">3 · Bom (SM-2)</button>
            <button class="btn btn-success btn-sm fc-rate" data-q="4">4 · Fácil (4+ dias)</button>
          </div>
        ` : ''}
      </div>
    `;

    const flipAction = () => { flipped = !flipped; draw(); };
    container.querySelector('#fc-card-el').onclick = flipAction;
    container.querySelector('#fc-flip').onclick = flipAction;
    container.querySelector('#fc-prev').onclick = () => { idx = (idx - 1 + cards.length) % cards.length; flipped = false; draw(); };
    container.querySelector('#fc-next').onclick = () => { idx = (idx + 1) % cards.length; flipped = false; draw(); };

    container.querySelectorAll('.fc-rate').forEach(b => {
      b.onclick = () => {
        studyState.reviewFlashcard(card.id, Number(b.dataset.q));
        flipped = false;
        if (!showAllByDefault && onReviewed) {
          onReviewed();
          return;
        }
        idx = (idx + 1) % cards.length;
        draw();
      };
    });
  }
  draw();
}
