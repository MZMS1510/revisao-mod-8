// View de Aula Guiada com Loop Pedagogico de 4 Abas:
// 1) Aula Guiada + Checkpoints inline + Materiais/Videos
// 2) Laboratorio Interativo
// 3) Flashcards SM-2 da aula
// 4) Exercicios Estilo Prova da aula

import { studyState } from '../state.js';
import { escapeHtml, renderBlock, encodeMaterialUrl } from '../utils.js';
import { getExtrasBySubject } from '../data/autoestudos.js';
import { getLab } from '../labs/lab-registry.js';
import { renderFlashcardsSession } from './flashcards.js';

export function renderLessonView(container, subject, lesson, opts = {}) {
  let activeTab = opts.tab || 'guide'; // guide | lab | cards | quiz
  let activeSecIdx = 0;
  if (opts.secId) {
    const found = lesson.sections.findIndex(s => s.id === opts.secId);
    if (found >= 0) activeSecIdx = found;
  }

  const allSubjLessons = subject.lessons;
  const lessonPos = allSubjLessons.findIndex(l => l.id === lesson.id);
  const prevLesson = lessonPos > 0 ? allSubjLessons[lessonPos - 1] : null;
  const nextLesson = lessonPos < allSubjLessons.length - 1 ? allSubjLessons[lessonPos + 1] : null;

  function renderShell() {
    const mastery = studyState.getLessonMastery(lesson);
    const done = studyState.isLessonDone(lesson.id);
    const lab = lesson.labId ? getLab(lesson.labId) : null;

    container.innerHTML = `
      <div class="stack-md">
        <div class="card stack-md">
          <div class="row-between">
            <div class="stack-sm">
              <div class="row-gap-sm">
                <a href="#/subject/${subject.id}" class="badge" style="background:${subject.color}22;color:${subject.color}">${escapeHtml(subject.name)}</a>
                <span class="badge">${escapeHtml(lesson.week)}</span>
                <span class="badge">~${lesson.estimatedMinutes} min</span>
              </div>
              <h1 style="margin:0;font-size:1.45rem">${escapeHtml(lesson.title)}</h1>
              <p class="muted" style="margin:0;font-size:0.9rem">${escapeHtml(lesson.summary)}</p>
            </div>
            <div class="stack-sm" style="min-width:210px">
              <div class="row-between" style="font-size:0.82rem"><span>Domínio desta aula</span><strong id="lesson-mastery-val">${mastery}%</strong></div>
              <div class="progress-track"><div class="progress-fill" id="lesson-mastery-bar" style="width:${mastery}%;background:${subject.color}"></div></div>
              <button class="btn ${done ? 'btn-success' : 'btn-secondary'} btn-sm" id="btn-toggle-lesson-done">
                ${done ? 'Aula Concluída ✓' : 'Marcar aula como concluída'}
              </button>
            </div>
          </div>

          ${(lesson.materials || []).length ? `
            <div class="row-gap-sm" style="border-top:1px solid var(--border);padding-top:10px">
              <small class="muted" style="font-weight:700">Materiais originais:</small>
              ${lesson.materials.map((m, i) => m.type === 'video'
                ? `<button class="btn btn-ghost btn-xs open-media-btn" data-m-idx="${i}">▶ ${escapeHtml(m.title)}</button>`
                : `<a class="btn btn-ghost btn-xs" href="${encodeMaterialUrl(m.path)}" target="_blank" rel="noopener">📄 ${escapeHtml(m.title)} ↗</a>`
              ).join('')}
            </div>
          ` : ''}
        </div>

        <div class="tabs">
          <button class="tab-btn ${activeTab === 'guide' ? 'active' : ''}" data-tab="guide">1. Aula Guiada (${lesson.sections.length})</button>
          <button class="tab-btn ${activeTab === 'lab' ? 'active' : ''}" data-tab="lab">2. Laboratório ${lab ? '⚡' : ''}</button>
          <button class="tab-btn ${activeTab === 'cards' ? 'active' : ''}" data-tab="cards">3. Flashcards (${(lesson.flashcards || []).length})</button>
          <button class="tab-btn ${activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz">4. Exercícios (${(lesson.questions || []).length})</button>
        </div>

        <div id="lesson-tab-body"></div>

        <div class="row-between" style="margin-top:8px">
          ${prevLesson ? `<a href="#/lesson/${subject.id}/${prevLesson.id}" class="btn btn-ghost btn-sm">← ${escapeHtml(prevLesson.title)}</a>` : '<span></span>'}
          ${nextLesson ? `<a href="#/lesson/${subject.id}/${nextLesson.id}" class="btn btn-primary btn-sm">Próxima: ${escapeHtml(nextLesson.title)} →</a>` : `<a href="#/subject/${subject.id}" class="btn btn-secondary btn-sm">Voltar à Matéria</a>`}
        </div>
      </div>
    `;

    container.querySelector('#btn-toggle-lesson-done').onclick = () => {
      studyState.toggleLessonDone(lesson.id);
      renderShell();
    };
    container.querySelectorAll('.open-media-btn').forEach(btn => {
      btn.onclick = () => {
        const m = lesson.materials[Number(btn.dataset.mIdx)];
        if (window.__cc08OpenMediaModal) window.__cc08OpenMediaModal(m);
      };
    });
    container.querySelectorAll('.tab-btn').forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.dataset.tab;
        renderShell();
      };
    });

    const body = container.querySelector('#lesson-tab-body');
    if (activeTab === 'guide') renderGuideTab(body);
    else if (activeTab === 'lab') renderLabTab(body, lab);
    else if (activeTab === 'cards') renderFlashcardsSession(body, {
      cards: lesson.flashcards || [],
      title: `Flashcards — ${lesson.title}`,
      showAllByDefault: true,
      onReviewed: () => {
        const m = studyState.getLessonMastery(lesson);
        const valEl = container.querySelector('#lesson-mastery-val');
        const barEl = container.querySelector('#lesson-mastery-bar');
        if (valEl) valEl.textContent = `${m}%`;
        if (barEl) barEl.style.width = `${m}%`;
      }
    });
    else renderQuizTab(body);
  }

  function renderGuideTab(body) {
    const sec = lesson.sections[activeSecIdx] || lesson.sections[0];
    const secDone = studyState.isSectionDone(lesson.id, sec.id);
    const extras = getExtrasBySubject(subject.id);

    body.innerHTML = `
      <div class="lesson-layout">
        <aside class="section-outline stack-sm">
          <div class="nav-label" style="padding:0 4px">Roteiro da Aula</div>
          ${lesson.sections.map((s, idx) => {
            const d = studyState.isSectionDone(lesson.id, s.id);
            return `
              <button class="section-link ${idx === activeSecIdx ? 'active' : ''}" data-sec-idx="${idx}">
                <span class="section-check ${d ? 'done' : ''}">${d ? '✓' : idx + 1}</span>
                <span>${escapeHtml(s.title)}</span>
              </button>
            `;
          }).join('')}
        </aside>

        <div class="stack-md">
          <article class="lesson-section-card">
            <h2>${escapeHtml(sec.title)}</h2>
            <div class="stack-sm">
              ${(sec.blocks || []).map(b => renderBlock(b, studyState)).join('')}
            </div>
            <div class="row-between" style="margin-top:24px;padding-top:14px;border-top:1px solid var(--border)">
              <button class="btn ${secDone ? 'btn-success' : 'btn-secondary'} btn-sm" id="btn-sec-done">
                ${secDone ? 'Seção estudada ✓' : 'Marcar seção como estudada'}
              </button>
              <div class="row-gap-sm">
                ${activeSecIdx > 0 ? `<button class="btn btn-ghost btn-sm" id="btn-sec-prev">← Anterior</button>` : ''}
                ${activeSecIdx < lesson.sections.length - 1
                  ? `<button class="btn btn-primary btn-sm" id="btn-sec-next">Marcar &amp; Avançar →</button>`
                  : `<button class="btn btn-primary btn-sm" id="btn-go-quiz">Ir para Exercícios da Aula →</button>`}
              </div>
            </div>
          </article>

          ${extras.length ? `
            <div class="card stack-sm">
              <div class="row-between">
                <strong>Autoestudos Extras recomendados para ${escapeHtml(subject.name)}</strong>
                <a href="#/materiais?tab=extras" class="btn btn-ghost btn-xs">Ver todos ↗</a>
              </div>
              <div class="row-gap-sm">
                ${extras.map(ex => `<a href="${escapeHtml(ex.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-xs">${escapeHtml(ex.kind)}: ${escapeHtml(ex.title)} ↗</a>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    body.querySelectorAll('[data-sec-idx]').forEach(btn => {
      btn.onclick = () => { activeSecIdx = Number(btn.dataset.secIdx); renderGuideTab(body); };
    });
    body.querySelector('#btn-sec-done').onclick = () => {
      studyState.toggleSectionDone(lesson.id, sec.id);
      renderShell();
    };
    const prevBtn = body.querySelector('#btn-sec-prev');
    if (prevBtn) prevBtn.onclick = () => { activeSecIdx--; renderGuideTab(body); };
    const nextBtn = body.querySelector('#btn-sec-next');
    if (nextBtn) nextBtn.onclick = () => {
      studyState.toggleSectionDone(lesson.id, sec.id, true);
      activeSecIdx++;
      renderShell();
    };
    const goQuiz = body.querySelector('#btn-go-quiz');
    if (goQuiz) goQuiz.onclick = () => {
      studyState.toggleSectionDone(lesson.id, sec.id, true);
      activeTab = 'quiz';
      renderShell();
    };

    // Eventos dos checkpoints inline
    body.querySelectorAll('[data-cp-id]').forEach(btn => {
      btn.onclick = () => {
        const cpId = btn.dataset.cpId;
        const sel = Number(btn.dataset.optIdx);
        const cp = sec.blocks.find(b => b.type === 'checkpoint' && b.id === cpId);
        if (!cp) return;
        studyState.recordCheckpoint(cpId, sel, sel === cp.correct);
        renderGuideTab(body);
      };
    });
    body.querySelectorAll('[data-cp-retry]').forEach(btn => {
      btn.onclick = () => {
        delete studyState.data.checkpoints[btn.dataset.cpRetry];
        studyState._save();
        renderGuideTab(body);
      };
    });
  }

  function renderLabTab(body, lab) {
    if (!lab) {
      body.innerHTML = `<div class="card"><p class="muted">Esta aula foca em síntese conceitual. Você pode explorar todos os simuladores na <a href="#/labs">Galeria de Laboratórios</a>.</p></div>`;
      return;
    }
    studyState.markLabVisited(lab.id);
    const mountPoint = document.createElement('div');
    body.innerHTML = '';
    body.appendChild(mountPoint);
    lab.mount(mountPoint);
  }

  function renderQuizTab(body) {
    const qs = lesson.questions || [];
    if (!qs.length) {
      body.innerHTML = `<div class="card"><p class="muted">Sem questões cadastradas para esta aula.</p></div>`;
      return;
    }
    const letters = ['A', 'B', 'C', 'D', 'E'];
    body.innerHTML = `
      <div class="stack-md">
        ${qs.map((q, qIdx) => {
          const hist = studyState.data.questionHistory[q.id];
          const answered = hist && hist.lastSelected >= 0;
          return `
            <div class="question-card">
              <div class="row-between">
                <span class="cp-badge">Questão ${qIdx + 1} de ${qs.length}</span>
                ${hist ? `<span class="badge ${hist.lastCorrect ? 'success' : 'danger'}">${hist.lastCorrect ? 'Acertou ✓' : 'Errou (salva no Caderno de Erros)'}</span>` : ''}
              </div>
              <div class="prose"><strong>${q.prompt}</strong></div>
              <div class="options-list">
                ${q.options.map((opt, oIdx) => {
                  let cls = 'option-btn';
                  if (answered) {
                    if (oIdx === q.correct) cls += ' correct';
                    else if (oIdx === hist.lastSelected && !hist.lastCorrect) cls += ' wrong';
                  }
                  return `
                    <button class="${cls}" data-q-id="${escapeHtml(q.id)}" data-o-idx="${oIdx}">
                      <span class="option-letter">${letters[oIdx]}</span>
                      <span>${opt}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${answered ? `
                <div class="feedback-box ${hist.lastCorrect ? 'ok' : 'err'}">
                  <strong>${hist.lastCorrect ? 'Excelente!' : 'Atenção à explicação:'}</strong>
                  ${q.optionNotes && q.optionNotes[hist.lastSelected] ? `<p><strong>Sua opção (${letters[hist.lastSelected]}):</strong> ${q.optionNotes[hist.lastSelected]}</p>` : ''}
                  <p style="margin:4px 0 0">${q.explanation}</p>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('[data-q-id]').forEach(btn => {
      btn.onclick = () => {
        const qId = btn.dataset.qId;
        const oIdx = Number(btn.dataset.oIdx);
        const q = qs.find(item => item.id === qId);
        if (!q) return;
        studyState.recordQuestion(qId, oIdx, oIdx === q.correct);
        renderQuizTab(body);
      };
    });
  }

  renderShell();
}
