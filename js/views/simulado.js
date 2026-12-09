// Modo Simulado Cronometrado, Simulado Estilo ENADE (20 Obj + 2 Disc), Raio-X e Caderno de Erros
import { SUBJECTS, getAllQuestions } from '../data/index.js';
import { ENADE_OBJECTIVES, generateEnadeExam } from '../data/enade.js';
import { studyState } from '../state.js';
import { escapeHtml, formatDuration } from '../utils.js';

export function renderSimuladoView(container, initialTab = 'enade') {
  let tab = initialTab; // 'enade' | 'new' | 'mistakes' | 'history'
  let examSession = null;
  let enadeSession = null;
  let timerHandle = null;

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function render() {
    if (enadeSession) {
      renderEnadeRunner();
      return;
    }
    if (examSession) {
      renderExamRunner();
      return;
    }
    const allQ = getAllQuestions();
    const mistakes = studyState.getMistakeQuestions(allQ);

    container.innerHTML = `
      <div class="stack-md">
        <div class="card row-between">
          <div>
            <h1 style="margin:0;font-size:1.45rem">Simulados, ENADE &amp; Caderno de Erros</h1>
            <small class="muted">Faça simulados no padrão ENADE (20 objetivas A–E + 2 discursivas) ou treine por matéria eliminando erros.</small>
          </div>
          <div class="tabs" style="border:0">
            <button class="tab-btn ${tab === 'enade' ? 'active' : ''}" data-t="enade">Simulado ENADE (20+2)</button>
            <button class="tab-btn ${tab === 'new' ? 'active' : ''}" data-t="new">Simulado Livre</button>
            <button class="tab-btn ${tab === 'mistakes' ? 'active' : ''}" data-t="mistakes">Caderno de Erros (${mistakes.length})</button>
            <button class="tab-btn ${tab === 'history' ? 'active' : ''}" data-t="history">Histórico (${studyState.data.simulados.length + (studyState.data.enadeHistory || []).length})</button>
          </div>
        </div>
        <div id="sim-body"></div>
      </div>
    `;

    container.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
    const body = container.querySelector('#sim-body');
    if (tab === 'enade') renderEnadeSetup(body);
    else if (tab === 'new') renderSetup(body, allQ);
    else if (tab === 'mistakes') renderMistakes(body, mistakes);
    else renderHistory(body);
  }

  // =========================================================================
  // SIMULADO ESTILO ENADE (20 Objetivas A-E + 2 Discursivas: Mat + Comp)
  // =========================================================================
  function renderEnadeSetup(body) {
    const answeredEnade = ENADE_OBJECTIVES.filter(q => studyState.data.questionHistory[q.id]).length;
    body.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <div>
            <span class="badge purple">Formato Oficial ENADE · 20 Objetivas + 2 Discursivas</span>
            <h2 style="margin:8px 0 4px;font-size:1.22rem">Prova Completa CC08 no Estilo ENADE</h2>
            <p class="muted" style="margin:0;font-size:0.9rem">Cada prova contém <strong>20 questões objetivas inéditas</strong> de 5 alternativas (<em>A–E</em>) balanceadas pelas 7 matérias (4 Comp, 4 Prog, 4 Mat, 2 Emb, 2 Design, 2 Negócios, 2 Liderança) + <strong>2 questões discursivas</strong> obrigatórias (<strong>1 Matemática + 1 Computação</strong>). Banco ENADE praticado: <strong>${answeredEnade} / ${ENADE_OBJECTIVES.length}</strong>.</p>
          </div>
        </div>
        <div class="lab-controls">
          <div class="field"><label>Caderno de Prova (5 cadernos disjuntos + Aleatório)</label>
            <select id="en-preset">
              <option value="random">Gerar Prova Aleatória (Prioriza inéditas)</option>
              <option value="prova1">Caderno ENADE #1 (Cifra Afim + Cache/AMAT)</option>
              <option value="prova2">Caderno ENADE #2 (Hash/HMAC + Concorrência/Banqueiro)</option>
              <option value="prova3">Caderno ENADE #3 (Feistel/AES + Escalonamento/DMA)</option>
              <option value="prova4">Caderno ENADE #4 (Probabilidade/XOR/Sal + Pipeline/Colab)</option>
              <option value="prova5">Caderno ENADE #5 (Frequência/OTP + Paginação/Isolamento)</option>
            </select>
          </div>
          <div class="field"><label>Cronômetro</label>
            <select id="en-time">
              <option value="7200" selected>120 minutos (Tempo ENADE)</option>
              <option value="5400">90 minutos</option>
              <option value="0">Sem limite de tempo</option>
            </select>
          </div>
          <button class="btn btn-primary" id="en-start">Iniciar Prova ENADE →</button>
        </div>
      </div>
    `;

    body.querySelector('#en-start').onclick = () => {
      const preset = body.querySelector('#en-preset').value;
      const limitSec = Number(body.querySelector('#en-time').value) || 0;
      const answeredIds = new Set(Object.keys(studyState.data.questionHistory));
      const generated = generateEnadeExam(preset, answeredIds);
      enadeSession = {
        preset,
        objectives: generated.objectives,
        discursiveMat: generated.discursiveMat,
        discursiveComp: generated.discursiveComp,
        answers: {},
        essays: { mat: '', comp: '' },
        rubricChecks: { mat: {}, comp: {} },
        part: 'obj', // 'obj' | 'disc-mat' | 'disc-comp'
        curIdx: 0,
        limitSec,
        remainingSec: limitSec,
        elapsedSec: 0,
        finished: false,
        savedToHistory: false
      };
      stopTimer();
      timerHandle = setInterval(() => {
        if (!enadeSession || enadeSession.finished || !document.body.contains(container)) { stopTimer(); return; }
        enadeSession.elapsedSec++;
        if (enadeSession.limitSec > 0) {
          enadeSession.remainingSec = Math.max(0, enadeSession.remainingSec - 1);
          const clk = container.querySelector('#enade-clock');
          if (clk) clk.textContent = formatDuration(enadeSession.remainingSec);
          if (enadeSession.remainingSec === 0) finishEnade();
        }
      }, 1000);
      render();
    };
  }

  function finishEnade() {
    stopTimer();
    enadeSession.finished = true;
    for (const q of enadeSession.objectives) {
      const sel = enadeSession.answers[q.id];
      const ok = sel === q.correct;
      studyState.recordQuestion(q.id, sel !== undefined ? sel : -1, ok);
    }
    render();
  }

  function calcEnadeScores() {
    const objTotal = enadeSession.objectives.length;
    const objCorrect = enadeSession.objectives.filter(q => enadeSession.answers[q.id] === q.correct).length;
    const objPct = (objCorrect / objTotal) * 100;

    const matPts = enadeSession.discursiveMat.rubric.reduce((s, r, i) => s + (enadeSession.rubricChecks.mat[i] ? r.pts : 0), 0);
    const compPts = enadeSession.discursiveComp.rubric.reduce((s, r, i) => s + (enadeSession.rubricChecks.comp[i] ? r.pts : 0), 0);
    const discPct = ((matPts + compPts) / 20) * 100;
    const finalPct = Math.round(objPct * 0.75 + discPct * 0.25);
    return { objTotal, objCorrect, objPct, matPts, compPts, discPct, finalPct };
  }

  function renderEnadeRunner() {
    if (enadeSession.finished) {
      const sc = calcEnadeScores();
      const letters = ['A', 'B', 'C', 'D', 'E'];

      const renderDiscReview = (disc, key, userText) => `
        <div class="card stack-md">
          <div class="row-between">
            <span class="badge purple">${escapeHtml(disc.title)}</span>
            <strong id="score-${key}">${key === 'mat' ? sc.matPts : sc.compPts} / 10 pts</strong>
          </div>
          <div class="prose">${disc.prompt}</div>
          <div class="grid-2">
            <div class="stack-sm">
              <strong>Sua Resposta Discursiva</strong>
              <div class="code-box"><pre style="white-space:pre-wrap;font-family:var(--font-sans)">${escapeHtml(userText || '(Em branco)')}</pre></div>
            </div>
            <div class="stack-sm">
              <strong>Espelho Oficial de Correção</strong>
              <div class="code-box"><pre style="white-space:pre-wrap;font-family:var(--font-sans)">${escapeHtml(disc.modelAnswer)}</pre></div>
            </div>
          </div>
          <div class="stack-sm">
            <strong>Autoavaliação por Rubrica (marque os critérios que você atingiu):</strong>
            ${disc.rubric.map((item, idx) => `
              <label class="enade-rubric-item">
                <span class="row-gap-sm"><input type="checkbox" class="en-rubric" data-key="${key}" data-idx="${idx}" ${enadeSession.rubricChecks[key][idx] ? 'checked' : ''}> <span>${escapeHtml(item.label)}</span></span>
                <span class="badge accent">+${item.pts} pts</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;

      container.innerHTML = `
        <div class="stack-lg">
          <div class="hero-banner">
            <div>
              <span class="badge ${sc.finalPct >= 70 ? 'success' : 'warn'}">Resultado ENADE (75% Objetivas + 25% Discursivas)</span>
              <h1 style="margin:6px 0 4px" id="en-final-heading">Nota Final: ${sc.finalPct}%</h1>
              <small class="muted">Objetivas: <strong>${sc.objCorrect}/${sc.objTotal} (${Math.round(sc.objPct)}%)</strong> · Discursiva Matemática: <strong id="en-mat-lbl">${sc.matPts}/10</strong> · Discursiva Computação: <strong id="en-comp-lbl">${sc.compPts}/10</strong> · Tempo: ${formatDuration(enadeSession.elapsedSec)}</small>
            </div>
            <div class="row-gap-sm">
              <button class="btn btn-primary btn-sm" id="en-save-hist" ${enadeSession.savedToHistory ? 'disabled' : ''}>${enadeSession.savedToHistory ? 'Salvo no Histórico ✓' : 'Salvar Nota no Histórico'}</button>
              <button class="btn btn-secondary btn-sm" id="en-back">Novo Simulado ENADE</button>
            </div>
          </div>

          <h2 style="margin:0;font-size:1.2rem">Correção das 2 Questões Discursivas</h2>
          ${renderDiscReview(enadeSession.discursiveMat, 'mat', enadeSession.essays.mat)}
          ${renderDiscReview(enadeSession.discursiveComp, 'comp', enadeSession.essays.comp)}

          <h2 style="margin:0;font-size:1.2rem">Gabarito das 20 Questões Objetivas (Erros salvos no Caderno de Erros)</h2>
          <div class="stack-md">
            ${enadeSession.objectives.map((q, idx) => {
              const sel = enadeSession.answers[q.id];
              const ok = sel === q.correct;
              return `
                <div class="question-card">
                  <div class="row-between">
                    <span class="badge">${idx + 1}. ${escapeHtml(q.subjectName)} · ${escapeHtml(q.format)}</span>
                    <span class="badge ${ok ? 'success' : 'danger'}">${ok ? 'Acertou ✓' : 'Errou ✕'}</span>
                  </div>
                  <div class="prose" style="margin-top:8px">${q.prompt}</div>
                  <p style="margin:8px 0 4px;font-size:0.86rem">Sua resposta: <strong>${sel !== undefined ? letters[sel] + ') ' + q.options[sel] : 'Em branco'}</strong><br>Gabarito: <strong style="color:var(--success)">${letters[q.correct]}) ${q.options[q.correct]}</strong></p>
                  <div class="feedback-box ${ok ? 'ok' : 'err'}">${q.explanation}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('.en-rubric').forEach(chk => {
        chk.onchange = () => {
          enadeSession.rubricChecks[chk.dataset.key][Number(chk.dataset.idx)] = chk.checked;
          enadeSession.savedToHistory = false;
          renderEnadeRunner();
        };
      });
      container.querySelector('#en-save-hist').onclick = () => {
        const latest = calcEnadeScores();
        studyState.recordEnade({
          preset: enadeSession.preset,
          objCorrect: latest.objCorrect,
          objTotal: latest.objTotal,
          discMatScore: latest.matPts,
          discCompScore: latest.compPts,
          finalPct: latest.finalPct,
          durationSec: enadeSession.elapsedSec
        });
        enadeSession.savedToHistory = true;
        renderEnadeRunner();
      };
      container.querySelector('#en-back').onclick = () => { enadeSession = null; render(); };
      return;
    }

    const letters = ['A', 'B', 'C', 'D', 'E'];
    const answeredObjCount = enadeSession.objectives.filter(q => enadeSession.answers[q.id] !== undefined).length;

    let bodyHtml = '';
    if (enadeSession.part === 'obj') {
      const q = enadeSession.objectives[enadeSession.curIdx];
      const sel = enadeSession.answers[q.id];
      bodyHtml = `
        <div class="question-card">
          <div class="row-between" style="margin-bottom:8px">
            <span class="badge accent">Objetiva ${enadeSession.curIdx + 1} / 20</span>
            <div class="row-gap-sm">
              <span class="badge purple">${escapeHtml(q.format)}</span>
              <span class="badge" style="background:${q.subjectColor}22;color:${q.subjectColor}">${escapeHtml(q.subjectName)}</span>
            </div>
          </div>
          <div class="prose">${q.prompt}</div>
          <div class="options-list">
            ${q.options.map((opt, oIdx) => `
              <button class="option-btn ${sel === oIdx ? 'selected' : ''}" data-en-ans="${oIdx}">
                <span class="option-letter">${letters[oIdx]}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="row-between">
          <button class="btn btn-secondary btn-sm" id="en-prev" ${enadeSession.curIdx === 0 ? 'disabled' : ''}>← Anterior</button>
          <div class="row-gap-sm">
            ${enadeSession.objectives.map((item, i) => `
              <button class="btn btn-xs ${i === enadeSession.curIdx ? 'btn-primary' : enadeSession.answers[item.id] !== undefined ? 'btn-secondary' : 'btn-ghost'}" data-en-jump="${i}">${i + 1}</button>
            `).join('')}
          </div>
          ${enadeSession.curIdx < 19
            ? `<button class="btn btn-secondary btn-sm" id="en-next">Próxima →</button>`
            : `<button class="btn btn-primary btn-sm" id="en-go-disc">Ir para Discursivas →</button>`}
        </div>
      `;
    } else {
      const isMat = enadeSession.part === 'disc-mat';
      const disc = isMat ? enadeSession.discursiveMat : enadeSession.discursiveComp;
      const key = isMat ? 'mat' : 'comp';
      bodyHtml = `
        <div class="card stack-md">
          <div class="row-between">
            <span class="badge purple">${escapeHtml(disc.title)}</span>
            <span class="badge">${escapeHtml(disc.topic)}</span>
          </div>
          <div class="prose">${disc.prompt}</div>
          <div class="field">
            <label>Sua resolução passo a passo / justificativa (será comparada ao espelho oficial na correção):</label>
            <textarea id="en-essay-input" class="enade-essay" placeholder="Desenvolva os cálculos, definições e justificativas completas para os itens (a), (b) e (c)...">${escapeHtml(enadeSession.essays[key])}</textarea>
            <small class="muted" id="en-char-count">${enadeSession.essays[key].length} caracteres</small>
          </div>
          <div class="row-between">
            <button class="btn btn-secondary btn-sm" id="en-disc-other">${isMat ? 'Ir para Discursiva 2 (Computação) →' : '← Voltar à Discursiva 1 (Matemática)'}</button>
            <button class="btn btn-primary btn-sm" id="en-finish-2">Finalizar Prova ENADE</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stack-md">
        <div class="card row-between">
          <div class="tabs" style="border:0">
            <button class="tab-btn ${enadeSession.part === 'obj' ? 'active' : ''}" data-en-part="obj">Objetivas (${answeredObjCount}/20)</button>
            <button class="tab-btn ${enadeSession.part === 'disc-mat' ? 'active' : ''}" data-en-part="disc-mat">D1 · Matemática ${enadeSession.essays.mat.trim() ? '✎' : ''}</button>
            <button class="tab-btn ${enadeSession.part === 'disc-comp' ? 'active' : ''}" data-en-part="disc-comp">D2 · Computação ${enadeSession.essays.comp.trim() ? '✎' : ''}</button>
          </div>
          <div class="row-gap-sm">
            ${enadeSession.limitSec > 0 ? `<span class="badge warn" id="enade-clock" style="font-family:var(--font-mono)">${formatDuration(enadeSession.remainingSec)}</span>` : ''}
            <button class="btn btn-primary btn-sm" id="en-finish">Finalizar e Corrigir</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;

    container.querySelectorAll('[data-en-part]').forEach(b => b.onclick = () => { enadeSession.part = b.dataset.enPart; renderEnadeRunner(); });
    container.querySelectorAll('[data-en-ans]').forEach(b => b.onclick = () => {
      const q = enadeSession.objectives[enadeSession.curIdx];
      enadeSession.answers[q.id] = Number(b.dataset.enAns);
      renderEnadeRunner();
    });
    container.querySelectorAll('[data-en-jump]').forEach(b => b.onclick = () => { enadeSession.curIdx = Number(b.dataset.enJump); renderEnadeRunner(); });
    const prevBtn = container.querySelector('#en-prev');
    if (prevBtn) prevBtn.onclick = () => { enadeSession.curIdx--; renderEnadeRunner(); };
    const nextBtn = container.querySelector('#en-next');
    if (nextBtn) nextBtn.onclick = () => { enadeSession.curIdx++; renderEnadeRunner(); };
    const goDisc = container.querySelector('#en-go-disc');
    if (goDisc) goDisc.onclick = () => { enadeSession.part = 'disc-mat'; renderEnadeRunner(); };

    const essayEl = container.querySelector('#en-essay-input');
    if (essayEl) {
      const key = enadeSession.part === 'disc-mat' ? 'mat' : 'comp';
      essayEl.oninput = () => {
        enadeSession.essays[key] = essayEl.value;
        const cc = container.querySelector('#en-char-count');
        if (cc) cc.textContent = `${essayEl.value.length} caracteres`;
      };
    }
    const discOther = container.querySelector('#en-disc-other');
    if (discOther) discOther.onclick = () => {
      enadeSession.part = enadeSession.part === 'disc-mat' ? 'disc-comp' : 'disc-mat';
      renderEnadeRunner();
    };
    const f1 = container.querySelector('#en-finish');
    if (f1) f1.onclick = finishEnade;
    const f2 = container.querySelector('#en-finish-2');
    if (f2) f2.onclick = finishEnade;
  }

  // =========================================================================
  // SIMULADO LIVRE (por materia / tempo)
  // =========================================================================
  function renderSetup(body, allQ) {
    body.innerHTML = `
      <div class="card stack-md">
        <strong>Configure seu Simulado Livre por Matéria (${allQ.length} questões disponíveis)</strong>
        <div>
          <label class="muted" style="font-size:0.82rem;font-weight:700">Matérias incluídas:</label>
          <div class="row-gap-sm" style="margin-top:8px">
            ${SUBJECTS.map(s => `<label class="badge" style="cursor:pointer"><input type="checkbox" class="sim-subj" value="${s.id}" checked> ${escapeHtml(s.name)} (${allQ.filter(q => q.subjectId === s.id).length})</label>`).join('')}
          </div>
        </div>
        <div class="lab-controls">
          <div class="field"><label>Estilo de questões</label>
            <select id="sim-style">
              <option value="all" selected>Todas (${allQ.length})</option>
              <option value="enade">Padrão ENADE 5 opções (${ENADE_OBJECTIVES.length})</option>
              <option value="lesson">Apenas questões das aulas (${allQ.length - ENADE_OBJECTIVES.length})</option>
            </select>
          </div>
          <div class="field"><label>Quantidade</label>
            <select id="sim-qty">
              <option value="10">10 questões (Sprint rápida)</option>
              <option value="20" selected>20 questões (Padrão)</option>
              <option value="35">35 questões (Maratona)</option>
              <option value="50">50 questões (Intensivo)</option>
              <option value="999">Todas filtradas</option>
            </select>
          </div>
          <div class="field"><label>Tempo limite</label>
            <select id="sim-time">
              <option value="0">Sem cronômetro</option>
              <option value="1800">30 minutos</option>
              <option value="3000" selected>50 minutos (Padrão Inteli)</option>
              <option value="5400">90 minutos</option>
            </select>
          </div>
          <label class="badge" style="cursor:pointer"><input type="checkbox" id="sim-unseen" checked> Priorizar inéditas</label>
          <button class="btn btn-primary" id="sim-start">Iniciar Simulado →</button>
        </div>
      </div>
    `;

    body.querySelector('#sim-start').onclick = () => {
      const selectedSubjs = new Set(Array.from(body.querySelectorAll('.sim-subj:checked')).map(c => c.value));
      const style = body.querySelector('#sim-style').value;
      const preferUnseen = body.querySelector('#sim-unseen').checked;
      const enadeSet = new Set(ENADE_OBJECTIVES.map(q => q.id));

      let filtered = allQ.filter(q => selectedSubjs.has(q.subjectId));
      if (style === 'enade') filtered = filtered.filter(q => enadeSet.has(q.id));
      else if (style === 'lesson') filtered = filtered.filter(q => !enadeSet.has(q.id));

      let pool;
      if (preferUnseen) {
        const unseen = shuffle(filtered.filter(q => !studyState.data.questionHistory[q.id]));
        const seen = shuffle(filtered.filter(q => studyState.data.questionHistory[q.id]));
        pool = [...unseen, ...seen];
      } else {
        pool = shuffle(filtered);
      }

      const qty = Math.min(pool.length, Number(body.querySelector('#sim-qty').value) || 20);
      if (qty === 0) return;
      const limitSec = Number(body.querySelector('#sim-time').value) || 0;
      examSession = {
        questions: pool.slice(0, qty),
        answers: {},
        curIdx: 0,
        limitSec,
        remainingSec: limitSec,
        elapsedSec: 0,
        finished: false
      };
      stopTimer();
      timerHandle = setInterval(() => {
        if (!examSession || examSession.finished || !document.body.contains(container)) { stopTimer(); return; }
        examSession.elapsedSec++;
        if (examSession.limitSec > 0) {
          examSession.remainingSec = Math.max(0, examSession.remainingSec - 1);
          const el = container.querySelector('#exam-clock');
          if (el) el.textContent = formatDuration(examSession.remainingSec);
          if (examSession.remainingSec === 0) finishExam();
        }
      }, 1000);
      render();
    };
  }

  function finishExam() {
    stopTimer();
    examSession.finished = true;
    const bySubj = {};
    let correct = 0;
    for (const q of examSession.questions) {
      const sel = examSession.answers[q.id];
      const ok = sel === q.correct;
      if (ok) correct++;
      if (!bySubj[q.subjectName]) bySubj[q.subjectName] = { total: 0, correct: 0 };
      bySubj[q.subjectName].total++;
      if (ok) bySubj[q.subjectName].correct++;
      if (sel !== undefined) studyState.recordQuestion(q.id, sel, ok);
      else studyState.recordQuestion(q.id, -1, false);
    }
    studyState.recordSimulado({
      total: examSession.questions.length,
      correct,
      durationSec: examSession.elapsedSec,
      bySubject: bySubj
    });
    render();
  }

  function renderExamRunner() {
    if (examSession.finished) {
      const total = examSession.questions.length;
      const correct = examSession.questions.filter(q => examSession.answers[q.id] === q.correct).length;
      const pct = Math.round((correct / total) * 100);
      const bySubj = {};
      for (const q of examSession.questions) {
        if (!bySubj[q.subjectName]) bySubj[q.subjectName] = { total: 0, ok: 0, color: q.subjectColor };
        bySubj[q.subjectName].total++;
        if (examSession.answers[q.id] === q.correct) bySubj[q.subjectName].ok++;
      }
      const letters = ['A', 'B', 'C', 'D', 'E'];

      container.innerHTML = `
        <div class="stack-md">
          <div class="hero-banner">
            <div>
              <span class="badge ${pct >= 70 ? 'success' : 'warn'}">Resultado do Simulado</span>
              <h1 style="margin:6px 0 4px">${correct} / ${total} acertos (${pct}%)</h1>
              <small class="muted">Tempo gasto: ${formatDuration(examSession.elapsedSec)} · Questões erradas foram enviadas ao Caderno de Erros.</small>
            </div>
            <button class="btn btn-primary" id="exam-done-back">Voltar aos Simulados</button>
          </div>

          <div class="card stack-sm">
            <strong>Raio-X por Matéria</strong>
            ${Object.entries(bySubj).map(([name, st]) => {
              const p = Math.round((st.ok / st.total) * 100);
              return `
                <div class="stack-sm">
                  <div class="row-between" style="font-size:0.86rem"><span>${escapeHtml(name)}</span><strong>${st.ok}/${st.total} (${p}%)</strong></div>
                  <div class="progress-track"><div class="progress-fill" style="width:${p}%;background:${st.color}"></div></div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="stack-md">
            ${examSession.questions.map((q, idx) => {
              const sel = examSession.answers[q.id];
              const ok = sel === q.correct;
              return `
                <div class="question-card">
                  <div class="row-between">
                    <span class="badge">${idx + 1}. ${escapeHtml(q.subjectName)}</span>
                    <span class="badge ${ok ? 'success' : 'danger'}">${ok ? 'Acertou ✓' : 'Errou ✕'}</span>
                  </div>
                  <div class="prose" style="margin-top:8px"><strong>${q.prompt}</strong></div>
                  <p style="margin:8px 0 4px;font-size:0.86rem">Sua resposta: <strong>${sel !== undefined ? letters[sel] + ') ' + q.options[sel] : 'Em branco'}</strong> | Gabarito: <strong style="color:var(--success)">${letters[q.correct]}) ${q.options[q.correct]}</strong></p>
                  <div class="feedback-box ${ok ? 'ok' : 'err'}">${q.explanation}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      container.querySelector('#exam-done-back').onclick = () => { examSession = null; render(); };
      return;
    }

    const q = examSession.questions[examSession.curIdx];
    const sel = examSession.answers[q.id];
    const letters = ['A', 'B', 'C', 'D', 'E'];

    container.innerHTML = `
      <div class="stack-md">
        <div class="card row-between">
          <div class="row-gap-sm">
            <span class="badge accent">Questão ${examSession.curIdx + 1} / ${examSession.questions.length}</span>
            <span class="badge" style="background:${q.subjectColor}22;color:${q.subjectColor}">${escapeHtml(q.subjectName)}</span>
          </div>
          <div class="row-gap-sm">
            ${examSession.limitSec > 0 ? `<span class="badge warn" id="exam-clock" style="font-family:var(--font-mono)">${formatDuration(examSession.remainingSec)}</span>` : ''}
            <button class="btn btn-primary btn-sm" id="exam-finish">Finalizar e Corrigir</button>
          </div>
        </div>

        <div class="question-card">
          <div class="prose"><strong>${q.prompt}</strong></div>
          <div class="options-list">
            ${q.options.map((opt, oIdx) => `
              <button class="option-btn ${sel === oIdx ? 'selected' : ''}" data-ans="${oIdx}">
                <span class="option-letter">${letters[oIdx]}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="row-between">
          <button class="btn btn-secondary btn-sm" id="ex-prev" ${examSession.curIdx === 0 ? 'disabled' : ''}>← Anterior</button>
          <div class="row-gap-sm">
            ${examSession.questions.map((item, i) => `
              <button class="btn btn-xs ${i === examSession.curIdx ? 'btn-primary' : examSession.answers[item.id] !== undefined ? 'btn-secondary' : 'btn-ghost'}" data-jump="${i}">${i + 1}</button>
            `).join('')}
          </div>
          <button class="btn btn-secondary btn-sm" id="ex-next" ${examSession.curIdx === examSession.questions.length - 1 ? 'disabled' : ''}>Próxima →</button>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
      examSession.answers[q.id] = Number(b.dataset.ans);
      renderExamRunner();
    });
    container.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { examSession.curIdx = Number(b.dataset.jump); renderExamRunner(); });
    container.querySelector('#ex-prev').onclick = () => { if (examSession.curIdx > 0) { examSession.curIdx--; renderExamRunner(); } };
    container.querySelector('#ex-next').onclick = () => { if (examSession.curIdx < examSession.questions.length - 1) { examSession.curIdx++; renderExamRunner(); } };
    container.querySelector('#exam-finish').onclick = finishExam;
  }

  function renderMistakes(body, mistakes) {
    if (!mistakes.length) {
      body.innerHTML = `<div class="card" style="text-align:center;padding:32px"><h3 style="margin-top:0">Caderno de Erros Zerado! ✅</h3><p class="muted">Sempre que você errar alguma questão nas aulas ou nos simulados, ela aparecerá aqui para você refazer até dominar.</p></div>`;
      return;
    }
    const letters = ['A', 'B', 'C', 'D', 'E'];
    body.innerHTML = `
      <div class="stack-md">
        ${mistakes.map(q => `
          <div class="question-card">
            <div class="row-between">
              <span class="badge" style="background:${q.subjectColor}22;color:${q.subjectColor}">${escapeHtml(q.subjectName)} · ${escapeHtml(q.lessonTitle || q.format || 'ENADE')}</span>
              <button class="btn btn-ghost btn-xs" data-clear-err="${escapeHtml(q.id)}">Marcar como dominada ✓</button>
            </div>
            <div class="prose" style="margin-top:8px"><strong>${q.prompt}</strong></div>
            <div class="options-list">
              ${q.options.map((opt, idx) => `<button class="option-btn" data-try-q="${escapeHtml(q.id)}" data-try-o="${idx}"><span class="option-letter">${letters[idx]}</span><span>${opt}</span></button>`).join('')}
            </div>
            <div id="err-fb-${escapeHtml(q.id)}"></div>
          </div>
        `).join('')}
      </div>
    `;
    body.querySelectorAll('[data-clear-err]').forEach(b => b.onclick = () => { studyState.clearFromMistakeBook(b.dataset.clearErr); render(); });
    body.querySelectorAll('[data-try-q]').forEach(b => b.onclick = () => {
      const q = mistakes.find(x => x.id === b.dataset.tryQ);
      const sel = Number(b.dataset.tryO);
      const ok = sel === q.correct;
      studyState.recordQuestion(q.id, sel, ok);
      const fb = body.querySelector(`#err-fb-${q.id}`);
      fb.innerHTML = `<div class="feedback-box ${ok ? 'ok' : 'err'}"><strong>${ok ? 'Acertou! Clique em "Marcar como dominada" acima para removê-la.' : 'Ainda não — veja a explicação:'}</strong><p style="margin:6px 0 0">${q.explanation}</p></div>`;
    });
  }

  function renderHistory(body) {
    const sims = studyState.data.simulados || [];
    const enades = studyState.data.enadeHistory || [];
    if (!sims.length && !enades.length) {
      body.innerHTML = `<div class="card"><p class="muted">Nenhum simulado concluído ainda.</p></div>`;
      return;
    }
    body.innerHTML = `
      <div class="stack-md">
        ${enades.length ? `
          <div class="card table-wrap">
            <strong>Histórico ENADE (20 Objetivas + 2 Discursivas)</strong>
            <table class="data-table" style="margin-top:8px">
              <thead><tr><th>Data</th><th>Caderno</th><th>Objetivas</th><th>Disc. Mat</th><th>Disc. Comp</th><th>Nota Final</th><th>Tempo</th></tr></thead>
              <tbody>
                ${enades.map(e => `<tr><td>${new Date(e.date).toLocaleString('pt-BR')}</td><td><code>${escapeHtml(e.preset)}</code></td><td>${e.objCorrect}/${e.objTotal}</td><td>${e.discMatScore}/10</td><td>${e.discCompScore}/10</td><td><strong>${e.finalPct}%</strong></td><td>${formatDuration(e.durationSec)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
        ${sims.length ? `
          <div class="card table-wrap">
            <strong>Histórico de Simulados Livres</strong>
            <table class="data-table" style="margin-top:8px">
              <thead><tr><th>Data</th><th>Resultado</th><th>Tempo</th><th>Por Matéria</th></tr></thead>
              <tbody>
                ${sims.map(s => {
                  const pct = Math.round((s.correct / s.total) * 100);
                  const details = Object.entries(s.bySubject || {}).map(([k, v]) => `${k}: ${v.correct}/${v.total}`).join(' · ');
                  return `<tr><td>${new Date(s.date).toLocaleString('pt-BR')}</td><td><strong>${s.correct}/${s.total} (${pct}%)</strong></td><td>${formatDuration(s.durationSec)}</td><td><small class="muted">${escapeHtml(details)}</small></td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;
  }

  render();
}
