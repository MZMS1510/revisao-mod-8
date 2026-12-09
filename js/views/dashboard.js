// Dashboard Principal e Visao de Materia
import { SUBJECTS, getAllLessons, getAllFlashcards, getAllQuestions, getAllMaterials } from '../data/index.js';
import { studyState } from '../state.js';
import { escapeHtml } from '../utils.js';

export function renderDashboard(container) {
  const allLessons = getAllLessons();
  const allCards = getAllFlashcards();
  const allQuestions = getAllQuestions();
  const allMaterials = getAllMaterials();

  const totalMastery = allLessons.length
    ? Math.round(allLessons.reduce((s, x) => s + studyState.getLessonMastery(x.lesson), 0) / allLessons.length)
    : 0;
  const doneLessons = allLessons.filter(x => studyState.isLessonDone(x.lesson.id) || studyState.getLessonMastery(x.lesson) >= 85).length;
  const dueCards = studyState.getDueFlashcards(allCards);
  const mistakes = studyState.getMistakeQuestions(allQuestions);

  // Recomendacao inteligente: aula de menor dominio
  const sortedByWeakness = [...allLessons].sort((a, b) => studyState.getLessonMastery(a.lesson) - studyState.getLessonMastery(b.lesson));
  const nextUp = sortedByWeakness[0];

  container.innerHTML = `
    <div class="stack-lg">
      <section class="hero-banner">
        <div class="stack-sm" style="max-width:660px">
          <span class="badge accent">Inteli · CC08 · Preparação Integral até a Semana 9</span>
          <h1 style="margin:0;font-size:1.65rem">Seu Guia Interativo para Dominar a Prova do Módulo 8</h1>
          <p class="muted" style="margin:0">Todas as <strong>7 matérias</strong>, <strong>${allLessons.length} aulas guiadas</strong>, <strong>13 laboratórios práticos</strong>, <strong>${allCards.length} flashcards SM-2</strong>, <strong>${allQuestions.length} questões comentadas</strong> e os <strong>${allMaterials.length} arquivos originais</strong> (incluindo os 23 vídeos em MP4).</p>
        </div>
        <div class="row-gap-sm">
          ${nextUp ? `<a href="#/lesson/${nextUp.subject.id}/${nextUp.lesson.id}" class="btn btn-primary">Estudar Próxima Aula →</a>` : ''}
          <a href="#/simulado?tab=enade" class="btn btn-secondary">Simulado ENADE (20+2)</a>
          <a href="#/materiais?tab=extras" class="btn btn-ghost">Autoestudos Extras</a>
        </div>
      </section>

      <section class="grid-4">
        <div class="stat-tile">
          <div class="stat-lbl">Prontidão Global</div>
          <div class="stat-val" style="color:var(--accent)">${totalMastery}%</div>
          <div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:${totalMastery}%"></div></div>
        </div>
        <div class="stat-tile">
          <div class="stat-lbl">Aulas Concluídas</div>
          <div class="stat-val">${doneLessons} <small class="muted" style="font-size:0.9rem">/ ${allLessons.length}</small></div>
        </div>
        <div class="stat-tile">
          <div class="stat-lbl">Flashcards para Revisar</div>
          <div class="stat-val" style="color:${dueCards.length ? 'var(--warn)' : 'var(--success)'}">${dueCards.length}</div>
          <a href="#/flashcards" style="font-size:0.78rem">Iniciar revisão SM-2 →</a>
        </div>
        <div class="stat-tile">
          <div class="stat-lbl">Caderno de Erros</div>
          <div class="stat-val" style="color:${mistakes.length ? 'var(--danger)' : 'var(--success)'}">${mistakes.length}</div>
          <a href="#/simulado?tab=mistakes" style="font-size:0.78rem">Revisar questões erradas →</a>
        </div>
      </section>

      ${nextUp ? `
        <section class="card row-between">
          <div class="stack-sm">
            <span class="badge purple">Próximo Passo Recomendado</span>
            <strong style="font-size:1.08rem">${escapeHtml(nextUp.subject.name)} · ${escapeHtml(nextUp.lesson.title)}</strong>
            <span class="muted" style="font-size:0.88rem">${escapeHtml(nextUp.lesson.summary)}</span>
          </div>
          <a href="#/lesson/${nextUp.subject.id}/${nextUp.lesson.id}" class="btn btn-primary btn-sm">Começar (${nextUp.lesson.estimatedMinutes} min)</a>
        </section>
      ` : ''}

      <section class="stack-md">
        <div class="row-between">
          <h2 style="margin:0;font-size:1.2rem">As 7 Matérias do Módulo</h2>
          <a href="#/materiais?tab=sheet" class="btn btn-ghost btn-sm">Ver Folha de Revisão de Véspera ↗</a>
        </div>
        <div class="grid-3">
          ${SUBJECTS.map(subj => {
            const mastery = studyState.getSubjectMastery(subj);
            const vids = subj.lessons.reduce((s, l) => s + (l.materials || []).filter(m => m.type === 'video').length, 0);
            return `
              <div class="card subject-card">
                <div class="row-between">
                  <div class="subject-card-bar" style="background:${subj.color}"></div>
                  <span class="badge">${subj.lessons.length} aulas${vids ? ` · ${vids} vídeos` : ''}</span>
                </div>
                <div>
                  <h3 style="margin:0 0 2px;font-size:1.12rem">${escapeHtml(subj.name)}</h3>
                  <small class="muted">${escapeHtml(subj.professor)} · ${escapeHtml(subj.weeks)}</small>
                </div>
                <p class="muted" style="margin:0;font-size:0.85rem;flex:1">${escapeHtml(subj.overview)}</p>
                <div class="stack-sm">
                  <div class="row-between" style="font-size:0.8rem"><span>Domínio</span><strong>${mastery}%</strong></div>
                  <div class="progress-track"><div class="progress-fill" style="width:${mastery}%;background:${subj.color}"></div></div>
                </div>
                <div class="row-between" style="margin-top:4px">
                  <a href="#/subject/${subj.id}" class="btn btn-secondary btn-sm" style="width:100%">Explorar Trilha →</a>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;
}

export function renderSubjectView(container, subject) {
  const mastery = studyState.getSubjectMastery(subject);
  container.innerHTML = `
    <div class="stack-lg">
      <div class="card stack-md">
        <div class="row-between">
          <div>
            <span class="badge" style="background:${subject.color}22;color:${subject.color}">${escapeHtml(subject.weeks)}</span>
            <h1 style="margin:6px 0 4px;font-size:1.6rem">${escapeHtml(subject.name)} — ${escapeHtml(subject.subtitle)}</h1>
            <small class="muted">${escapeHtml(subject.professor)}</small>
          </div>
          <div style="min-width:170px">
            <div class="row-between" style="font-size:0.82rem"><span>Domínio da matéria</span><strong>${mastery}%</strong></div>
            <div class="progress-track" style="margin-top:6px"><div class="progress-fill" style="width:${mastery}%;background:${subject.color}"></div></div>
          </div>
        </div>
        <p class="muted" style="margin:0">${escapeHtml(subject.overview)}</p>
      </div>

      <div class="stack-md">
        ${subject.lessons.map((lesson, idx) => {
          const lm = studyState.getLessonMastery(lesson);
          const done = studyState.isLessonDone(lesson.id);
          const vids = (lesson.materials || []).filter(m => m.type === 'video').length;
          return `
            <div class="card row-between">
              <div class="stack-sm" style="max-width:720px">
                <div class="row-gap-sm">
                  <span class="badge accent">${idx + 1}. ${escapeHtml(lesson.week)}</span>
                  ${done ? '<span class="badge success">Concluída ✓</span>' : ''}
                  ${lesson.labId ? '<span class="badge purple">Tem Lab Interativo</span>' : ''}
                  ${vids ? `<span class="badge">${vids} pílulas MP4</span>` : ''}
                </div>
                <h3 style="margin:0;font-size:1.12rem">${escapeHtml(lesson.title)}</h3>
                <p class="muted" style="margin:0;font-size:0.87rem">${escapeHtml(lesson.summary)}</p>
                <small class="muted">${lesson.sections.length} seções · ${(lesson.flashcards || []).length} flashcards · ${(lesson.questions || []).length} exercícios · Domínio: <strong>${lm}%</strong></small>
              </div>
              <a href="#/lesson/${subject.id}/${lesson.id}" class="btn btn-primary btn-sm">Estudar Aula →</a>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
