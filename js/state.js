// Gerenciamento de estado e algoritmo SM-2 persistido em localStorage

const STORAGE_KEY = 'cc08_study_platform_v1';

const DEFAULT_STATE = {
  theme: 'dark',
  completedSections: {},   // { [lessonId]: string[] }
  completedLessons: {},    // { [lessonId]: boolean }
  checkpoints: {},         // { [cpId]: { selected: number, correct: boolean } }
  flashcards: {},          // { [cardId]: { ease: number, interval: number, reps: number, dueAt: number } }
  questionHistory: {},     // { [qId]: { attempts: number, correctCount: number, lastCorrect: boolean, lastSelected: number, inMistakeBook: boolean } }
  simulados: [],           // { date, total, correct, durationSec, bySubject }
  enadeHistory: [],        // { date, preset, objCorrect, objTotal, discMatScore, discCompScore, finalPct, durationSec }
  completedExtras: {},     // { [extraId]: boolean }
  labsVisited: {},         // { [labId]: boolean }
  pomodoroSessions: 0
};

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

class StudyState {
  constructor() {
    this.data = this._load();
    this.listeners = new Set();
  }

  _load() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      return { ...cloneDefaults(), ...parsed };
    } catch {
      return cloneDefaults();
    }
  }

  _save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      }
    } catch {
      // ignora erro de quota
    }
    this.listeners.forEach(fn => fn(this.data));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  getTheme() {
    return this.data.theme || 'dark';
  }

  toggleTheme() {
    this.data.theme = this.getTheme() === 'dark' ? 'light' : 'dark';
    this._save();
    return this.data.theme;
  }

  isSectionDone(lessonId, sectionId) {
    return (this.data.completedSections[lessonId] || []).includes(sectionId);
  }

  toggleSectionDone(lessonId, sectionId, forceDone = null) {
    const list = new Set(this.data.completedSections[lessonId] || []);
    const willAdd = forceDone !== null ? forceDone : !list.has(sectionId);
    if (willAdd) list.add(sectionId);
    else list.delete(sectionId);
    this.data.completedSections[lessonId] = Array.from(list);
    this._save();
    return willAdd;
  }

  isLessonDone(lessonId) {
    return !!this.data.completedLessons[lessonId];
  }

  toggleLessonDone(lessonId) {
    this.data.completedLessons[lessonId] = !this.data.completedLessons[lessonId];
    this._save();
    return this.data.completedLessons[lessonId];
  }

  recordCheckpoint(cpId, selected, isCorrect) {
    this.data.checkpoints[cpId] = { selected, correct: isCorrect };
    this._save();
  }

  getCheckpoint(cpId) {
    return this.data.checkpoints[cpId] || null;
  }

  recordQuestion(qId, selected, isCorrect) {
    const prev = this.data.questionHistory[qId] || {
      attempts: 0,
      correctCount: 0,
      lastCorrect: false,
      lastSelected: -1,
      inMistakeBook: false
    };
    const next = {
      attempts: prev.attempts + 1,
      correctCount: prev.correctCount + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      lastSelected: selected,
      inMistakeBook: isCorrect ? prev.inMistakeBook : true
    };
    this.data.questionHistory[qId] = next;
    this._save();
    return next;
  }

  clearFromMistakeBook(qId) {
    if (this.data.questionHistory[qId]) {
      this.data.questionHistory[qId].inMistakeBook = false;
      this._save();
    }
  }

  // SM-2 simplificado: quality 1=Rever ja, 2=Dificil, 3=Bom, 4=Facil
  reviewFlashcard(cardId, quality) {
    const now = Date.now();
    const DAY = 86400000;
    const prev = this.data.flashcards[cardId] || { ease: 2.5, interval: 0, reps: 0, dueAt: 0 };
    let { ease, interval, reps } = prev;

    if (quality === 1) {
      reps = 0;
      interval = 0;
      ease = Math.max(1.3, ease - 0.2);
      this.data.flashcards[cardId] = { ease, interval, reps, dueAt: now + 10 * 60 * 1000 };
    } else {
      if (quality === 2) {
        interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
        ease = Math.max(1.3, ease - 0.12);
      } else if (quality === 3) {
        interval = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease);
      } else {
        interval = reps === 0 ? 4 : Math.round(interval * ease * 1.3);
        ease = Math.min(3.0, ease + 0.1);
      }
      reps += 1;
      this.data.flashcards[cardId] = { ease, interval, reps, dueAt: now + interval * DAY };
    }
    this._save();
    return this.data.flashcards[cardId];
  }

  isCardDue(cardId) {
    const rec = this.data.flashcards[cardId];
    if (!rec) return true;
    return Date.now() >= rec.dueAt;
  }

  getDueFlashcards(cards) {
    return cards.filter(c => this.isCardDue(c.id));
  }

  getMistakeQuestions(allQuestions) {
    return allQuestions.filter(q => this.data.questionHistory[q.id]?.inMistakeBook);
  }

  recordSimulado(entry) {
    this.data.simulados.unshift({ ...entry, date: new Date().toISOString() });
    if (this.data.simulados.length > 30) this.data.simulados.length = 30;
    this._save();
  }

  recordEnade(entry) {
    this.data.enadeHistory.unshift({ ...entry, date: new Date().toISOString() });
    if (this.data.enadeHistory.length > 30) this.data.enadeHistory.length = 30;
    this._save();
  }

  isExtraDone(extraId) {
    return !!this.data.completedExtras[extraId];
  }

  toggleExtraDone(extraId) {
    this.data.completedExtras[extraId] = !this.data.completedExtras[extraId];
    this._save();
    return this.data.completedExtras[extraId];
  }

  markLabVisited(labId) {
    if (!labId || this.data.labsVisited[labId]) return;
    this.data.labsVisited[labId] = true;
    this._save();
  }

  incrementPomodoro() {
    this.data.pomodoroSessions += 1;
    this._save();
  }

  getLessonCheckpoints(lesson) {
    const cps = [];
    for (const sec of lesson.sections || []) {
      for (const blk of sec.blocks || []) {
        if (blk.type === 'checkpoint') cps.push(blk);
      }
    }
    return cps;
  }

  getLessonMastery(lesson) {
    const totalSecs = (lesson.sections || []).length || 1;
    const doneSecs = (this.data.completedSections[lesson.id] || []).length;
    const secRatio = this.isLessonDone(lesson.id) ? 1 : Math.min(1, doneSecs / totalSecs);

    const cps = this.getLessonCheckpoints(lesson);
    const cpRatio = cps.length === 0
      ? secRatio
      : cps.filter(cp => this.data.checkpoints[cp.id]?.correct).length / cps.length;

    const cards = lesson.flashcards || [];
    const cardRatio = cards.length === 0
      ? secRatio
      : cards.filter(c => (this.data.flashcards[c.id]?.reps || 0) >= 1).length / cards.length;

    const qs = lesson.questions || [];
    const qRatio = qs.length === 0
      ? secRatio
      : qs.filter(q => this.data.questionHistory[q.id]?.lastCorrect).length / qs.length;

    return Math.round((secRatio * 0.25 + cpRatio * 0.25 + cardRatio * 0.20 + qRatio * 0.30) * 100);
  }

  getSubjectMastery(subject) {
    const lessons = subject.lessons || [];
    if (!lessons.length) return 0;
    const sum = lessons.reduce((acc, l) => acc + this.getLessonMastery(l), 0);
    return Math.round(sum / lessons.length);
  }

  exportJSON() {
    return JSON.stringify(this.data, null, 2);
  }

  importJSON(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') throw new Error('JSON inválido');
    this.data = { ...cloneDefaults(), ...parsed };
    this._save();
  }

  resetAll() {
    this.data = cloneDefaults();
    this._save();
  }
}

export const studyState = new StudyState();
