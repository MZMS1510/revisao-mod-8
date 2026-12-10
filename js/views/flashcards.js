// View de Flashcards com Algoritmo de Revisao Espacada SM-2
import { SUBJECTS, getAllFlashcards } from '../data/index.js';
import { studyState } from '../state.js';
import { escapeHtml } from '../utils.js';

let activeKeyHandler = null;

function detachKeyHandler() {
  if (activeKeyHandler && typeof document !== 'undefined') {
    document.removeEventListener('keydown', activeKeyHandler);
  }
  activeKeyHandler = null;
}

export function renderFlashcardsView(container) {
  let subjectFilter = 'all';
  let onlyDue = true;
  let currentIdx = 0;

  const initialAll = getAllFlashcards();
  const initialDueCount = studyState.getDueFlashcards(initialAll).length;

  container.innerHTML = `
    <div class="stack-md">
      <div class="card row-between">
        <div>
          <h1 style="margin:0;font-size:1.4rem">Revisão Espaçada (SM-2)</h1>
          <small class="muted">Vire o card tentando responder em voz alta antes de conferir. Classifique sua lembrança para agendar a próxima revisão.</small>
        </div>
        <div class="row-gap-sm">
          <select id="fc-subj" style="background:var(--bg-surface-2);color:var(--text-primary);border:1px solid var(--border);border-radius:8px;padding:7px 10px">
            <option value="all" id="fc-all-opt">Todas as matérias (${initialDueCount})</option>
            ${SUBJECTS.map(s => `<option value="${s.id}" ${subjectFilter === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
          </select>
          <label class="badge" style="cursor:pointer"><input type="checkbox" id="fc-due" ${onlyDue ? 'checked' : ''}> Apenas vencidos</label>
        </div>
      </div>
      <div id="fc-stage"></div>
    </div>
  `;

  const subjSelect = container.querySelector('#fc-subj');
  const dueCheckbox = container.querySelector('#fc-due');
  const allOpt = container.querySelector('#fc-all-opt');
  const stageEl = container.querySelector('#fc-stage');

  function renderStage() {
    const all = getAllFlashcards();
    const allCount = onlyDue ? studyState.getDueFlashcards(all).length : all.length;
    if (allOpt) allOpt.textContent = `Todas as matérias (${allCount})`;

    const bySubj = subjectFilter === 'all' ? all : all.filter(c => c.subjectId === subjectFilter);
    const list = onlyDue ? studyState.getDueFlashcards(bySubj) : bySubj;

    renderFlashcardsSession(stageEl, {
      cards: list,
      showAllByDefault: !onlyDue,
      initialIdx: currentIdx,
      onIndexChange: i => { currentIdx = i; },
      onReviewed: onlyDue
        ? (_card, _q, reviewedIdx) => {
            currentIdx = reviewedIdx;
            renderStage();
          }
        : null
    });
  }

  subjSelect.onchange = e => {
    subjectFilter = e.target.value;
    currentIdx = 0;
    renderStage();
  };
  dueCheckbox.onchange = e => {
    onlyDue = e.target.checked;
    currentIdx = 0;
    renderStage();
  };

  renderStage();
}

export function renderFlashcardsSession(
  container,
  { cards, title = '', showAllByDefault = false, initialIdx = 0, onIndexChange = null, onReviewed = null }
) {
  detachKeyHandler();

  if (!cards.length) {
    container.innerHTML = `
      <div class="card" style="text-align:center;padding:34px">
        <h3 style="margin-top:0">Tudo revisado por enquanto!</h3>
        <p class="muted">Nenhum flashcard vencido neste filtro. Desmarque "Apenas vencidos" se quiser praticar livremente.</p>
      </div>
    `;
    return;
  }

  let idx = Math.min(Math.max(0, initialIdx), cards.length - 1);
  let flipped = false;

  function flipAction() {
    flipped = !flipped;
    const cardEl = container.querySelector('#fc-card-el');
    const frontEl = container.querySelector('.flashcard-front');
    const backEl = container.querySelector('.flashcard-back');
    const flipBtn = container.querySelector('#fc-flip');
    const rateRow = container.querySelector('#fc-rate-row');

    if (cardEl) {
      cardEl.classList.toggle('flipped', flipped);
      cardEl.setAttribute('aria-pressed', String(flipped));
    }
    if (frontEl) frontEl.setAttribute('aria-hidden', String(flipped));
    if (backEl) backEl.setAttribute('aria-hidden', String(!flipped));
    if (flipBtn) flipBtn.textContent = flipped ? 'Mostrar Pergunta' : 'Virar Resposta';
    if (rateRow) rateRow.hidden = !flipped;
  }

  function goPrev() {
    if (cards.length <= 1) return;
    idx = (idx - 1 + cards.length) % cards.length;
    flipped = false;
    onIndexChange?.(idx);
    draw();
  }

  function goNext() {
    if (cards.length <= 1) return;
    idx = (idx + 1) % cards.length;
    flipped = false;
    onIndexChange?.(idx);
    draw();
  }

  function rateCard(quality) {
    const card = cards[idx];
    if (!card) return;
    studyState.reviewFlashcard(card.id, quality);
    flipped = false;
    if (!showAllByDefault && onReviewed) {
      onReviewed(card, quality, idx);
      return;
    }
    idx = (idx + 1) % cards.length;
    onIndexChange?.(idx);
    onReviewed?.(card, quality, idx);
    draw();
  }

  function draw() {
    if (idx >= cards.length) idx = 0;
    const card = cards[idx];
    const rec = studyState.data.flashcards[card.id];
    const navDisabled = cards.length <= 1 ? 'disabled' : '';

    container.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <div>${title ? `<strong>${escapeHtml(title)}</strong>` : `<span class="badge" style="background:${card.subjectColor || 'var(--accent)'}22;color:${card.subjectColor || 'var(--accent)'}">${escapeHtml(card.subjectName || '')} · ${escapeHtml(card.lessonTitle || '')}</span>`}</div>
          <span class="badge">Card ${idx + 1} / ${cards.length} ${rec ? `· Reps: ${rec.reps}` : '· Novo'}</span>
        </div>

        <div class="flashcard-scene">
          <div class="flashcard-card ${flipped ? 'flipped' : ''}" id="fc-card-el" tabindex="0" role="button" aria-pressed="${flipped}" aria-label="Virar flashcard">
            <div class="flashcard-face flashcard-front" aria-hidden="${flipped}">
              <small class="muted" style="margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em">Pergunta (clique ou Espaço para virar)</small>
              <div style="font-size:1.15rem;font-weight:700">${escapeHtml(card.front)}</div>
            </div>
            <div class="flashcard-face flashcard-back" aria-hidden="${!flipped}">
              <small class="muted" style="margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em">Resposta (teclas 1–4 para avaliar · Espaço para virar)</small>
              <div style="font-size:1.03rem;color:var(--text-primary)">${escapeHtml(card.back)}</div>
            </div>
          </div>
        </div>

        <div class="row-gap-sm" style="justify-content:center">
          <button class="btn btn-secondary btn-sm" id="fc-prev" ${navDisabled}>← Anterior</button>
          <button class="btn btn-primary btn-sm" id="fc-flip">${flipped ? 'Mostrar Pergunta' : 'Virar Resposta'}</button>
          <button class="btn btn-secondary btn-sm" id="fc-next" ${navDisabled}>Pular →</button>
        </div>

        <div class="row-gap-sm fc-rate-row" id="fc-rate-row" style="justify-content:center" ${flipped ? '' : 'hidden'}>
          <button class="btn btn-danger btn-sm fc-rate" data-q="1">1 · Esqueci (10 min)</button>
          <button class="btn btn-secondary btn-sm fc-rate" data-q="2">2 · Difícil (1 dia)</button>
          <button class="btn btn-primary btn-sm fc-rate" data-q="3">3 · Bom (SM-2)</button>
          <button class="btn btn-success btn-sm fc-rate" data-q="4">4 · Fácil (4+ dias)</button>
        </div>
      </div>
    `;

    container.querySelector('#fc-card-el').onclick = flipAction;
    container.querySelector('#fc-flip').onclick = flipAction;
    container.querySelector('#fc-prev').onclick = goPrev;
    container.querySelector('#fc-next').onclick = goNext;

    container.querySelectorAll('.fc-rate').forEach(b => {
      b.onclick = () => rateCard(Number(b.dataset.q));
    });
  }

  activeKeyHandler = e => {
    if (!container.isConnected) {
      detachKeyHandler();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const searchModal = document.getElementById('search-modal');
    const mediaModal = document.getElementById('media-modal');
    if ((searchModal && !searchModal.hidden) || (mediaModal && !mediaModal.hidden)) return;

    const target = e.target;
    const tag = target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;

    if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') {
      if ((tag === 'BUTTON' || tag === 'A') && target?.id !== 'fc-card-el') return;
      e.preventDefault();
      flipAction();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (flipped && (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4')) {
      e.preventDefault();
      rateCard(Number(e.key));
    }
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', activeKeyHandler);
  }

  draw();
}
