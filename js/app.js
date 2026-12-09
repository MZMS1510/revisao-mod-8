// Roteador principal SPA, Sidebar dinamica, Busca Ctrl+K, Pomodoro e Player de Midia
import { SUBJECTS, getSubject, getLesson, getAllFlashcards, getAllQuestions, searchCatalog } from './data/index.js';
import { studyState } from './state.js';
import { applyIcons, escapeHtml, formatDuration, encodeMaterialUrl } from './utils.js';
import { renderDashboard, renderSubjectView } from './views/dashboard.js';
import { renderLessonView } from './views/lesson.js';
import { renderFlashcardsView } from './views/flashcards.js';
import { renderSimuladoView } from './views/simulado.js';
import { renderLabsHubView } from './views/labs-hub.js';
import { renderMaterialsView } from './views/materiais.js';

const mainEl = document.getElementById('app-main');
const breadcrumbEl = document.getElementById('breadcrumb');
const sidebarSubjectsEl = document.getElementById('sidebar-subjects');
const sidebarEl = document.getElementById('sidebar');

function applyTheme() {
  const theme = studyState.getTheme();
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
}

function updateSidebarCounts() {
  const due = studyState.getDueFlashcards(getAllFlashcards()).length;
  const dueEl = document.getElementById('nav-due-count');
  if (dueEl) dueEl.textContent = due;

  const mistakes = studyState.getMistakeQuestions(getAllQuestions()).length;
  const misEl = document.getElementById('nav-mistake-count');
  if (misEl) {
    misEl.textContent = mistakes;
    misEl.hidden = mistakes === 0;
  }

  sidebarSubjectsEl.innerHTML = SUBJECTS.map(subj => {
    const pct = studyState.getSubjectMastery(subj);
    const active = location.hash.includes(`/subject/${subj.id}`) || location.hash.includes(`/lesson/${subj.id}/`);
    return `
      <a href="#/subject/${subj.id}" class="nav-item ${active ? 'active' : ''}">
        <span class="subject-nav-dot" style="background:${subj.color}"></span>
        <span>${escapeHtml(subj.name)}</span>
        <span class="subject-nav-pct">${pct}%</span>
      </a>
    `;
  }).join('');
}

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/dashboard';
  const [pathPart, queryPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const query = Object.fromEntries(new URLSearchParams(queryPart || ''));
  return { parts, query };
}

function setActiveTopNav(routeName) {
  document.querySelectorAll('.nav-item[data-route]').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-route') === routeName);
  });
}

function router() {
  const { parts, query } = parseRoute();
  const route = parts[0] || 'dashboard';
  sidebarEl.classList.remove('open');
  updateSidebarCounts();

  if (route === 'subject' && parts[1]) {
    const subj = getSubject(parts[1]);
    if (subj) {
      setActiveTopNav('');
      breadcrumbEl.innerHTML = `<a href="#/dashboard">Painel</a> / ${escapeHtml(subj.name)}`;
      renderSubjectView(mainEl, subj);
      return;
    }
  }

  if (route === 'lesson' && parts[1] && parts[2]) {
    const found = getLesson(parts[1], parts[2]);
    if (found) {
      setActiveTopNav('');
      breadcrumbEl.innerHTML = `<a href="#/dashboard">Painel</a> / <a href="#/subject/${found.subject.id}">${escapeHtml(found.subject.name)}</a> / ${escapeHtml(found.lesson.week)}`;
      renderLessonView(mainEl, found.subject, found.lesson, { secId: query.sec, tab: query.tab });
      return;
    }
  }

  if (route === 'labs') {
    setActiveTopNav('labs');
    breadcrumbEl.innerHTML = `<a href="#/dashboard">Painel</a> / Laboratórios Interativos`;
    renderLabsHubView(mainEl, parts[1] || null);
    return;
  }

  if (route === 'flashcards') {
    setActiveTopNav('flashcards');
    breadcrumbEl.innerHTML = `<a href="#/dashboard">Painel</a> / Flashcards SM-2`;
    renderFlashcardsView(mainEl);
    return;
  }

  if (route === 'simulado') {
    setActiveTopNav('simulado');
    breadcrumbEl.innerHTML = `<a href="#/dashboard">Painel</a> / Simulados, ENADE &amp; Erros`;
    renderSimuladoView(mainEl, query.tab || 'enade');
    return;
  }

  if (route === 'materiais') {
    setActiveTopNav('materiais');
    breadcrumbEl.innerHTML = `<a href="#/dashboard">Painel</a> / Materiais &amp; Resumão`;
    renderMaterialsView(mainEl, query.tab || 'files');
    return;
  }

  setActiveTopNav('dashboard');
  breadcrumbEl.textContent = 'Painel & Plano de Estudos CC08';
  renderDashboard(mainEl);
}

// Busca Global (Ctrl+K)
const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('global-search-input');
const searchResults = document.getElementById('global-search-results');

function openSearch() {
  searchModal.hidden = false;
  searchInput.value = '';
  searchResults.innerHTML = '<p class="muted">Digite pelo menos 2 caracteres para buscar em aulas, conceitos, flashcards e materiais.</p>';
  setTimeout(() => searchInput.focus(), 20);
}
function closeSearch() { searchModal.hidden = true; }

searchInput.addEventListener('input', () => {
  const hits = searchCatalog(searchInput.value);
  if (searchInput.value.trim().length < 2) {
    searchResults.innerHTML = '<p class="muted">Digite pelo menos 2 caracteres...</p>';
    return;
  }
  if (!hits.length) {
    searchResults.innerHTML = '<p class="muted">Nenhum resultado encontrado.</p>';
    return;
  }
  searchResults.innerHTML = hits.map(h => `
    <a href="${h.route}" class="search-hit">
      <div class="row-between"><strong>${escapeHtml(h.title)}</strong><span class="badge accent">${escapeHtml(h.kind)}</span></div>
      <small class="muted">${escapeHtml(h.subtitle)}</small>
    </a>
  `).join('');
  searchResults.querySelectorAll('a').forEach(a => a.onclick = () => closeSearch());
});

document.getElementById('btn-open-search').onclick = openSearch;
document.getElementById('btn-close-search').onclick = closeSearch;
searchModal.onclick = e => { if (e.target === searchModal) closeSearch(); };
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchModal.hidden ? openSearch() : closeSearch();
  } else if (e.key === 'Escape') {
    closeSearch();
    closeMediaModal();
  }
});

// Modal de Player MP4 / Midia
const mediaModal = document.getElementById('media-modal');
const mediaBody = document.getElementById('media-modal-body');

function closeMediaModal() {
  const vid = mediaBody.querySelector('video');
  if (vid) vid.pause();
  mediaModal.hidden = true;
  mediaBody.innerHTML = '';
}

window.__cc08OpenMediaModal = function openMediaModal(material) {
  const url = encodeMaterialUrl(material.path);
  document.getElementById('media-modal-title').textContent = material.title;
  document.getElementById('media-modal-subtitle').textContent = material.path;
  document.getElementById('media-modal-newtab').href = url;
  if (material.type === 'video') {
    mediaBody.innerHTML = `<video class="video-player" controls autoplay preload="metadata" src="${url}"></video>`;
  } else {
    mediaBody.innerHTML = `<iframe src="${url}" style="width:100%;height:65vh;border:0;border-radius:8px;background:#fff"></iframe>`;
  }
  mediaModal.hidden = false;
};
document.getElementById('btn-close-media').onclick = closeMediaModal;
mediaModal.onclick = e => { if (e.target === mediaModal) closeMediaModal(); };

// Pomodoro Widget
let pomoSeconds = 25 * 60;
let pomoRunning = false;
let pomoIsBreak = false;
let pomoTimer = null;

function renderPomo() {
  document.getElementById('pomo-time').textContent = formatDuration(pomoSeconds);
  const dot = document.getElementById('pomo-dot');
  dot.className = 'pomo-dot ' + (pomoRunning ? (pomoIsBreak ? 'break' : 'running') : '');
}
document.getElementById('pomo-toggle').onclick = () => {
  pomoRunning = !pomoRunning;
  if (pomoRunning && !pomoTimer) {
    pomoTimer = setInterval(() => {
      if (!pomoRunning) return;
      pomoSeconds--;
      if (pomoSeconds <= 0) {
        if (!pomoIsBreak) studyState.incrementPomodoro();
        pomoIsBreak = !pomoIsBreak;
        pomoSeconds = (pomoIsBreak ? 5 : 25) * 60;
        pomoRunning = false;
      }
      renderPomo();
    }, 1000);
  }
  renderPomo();
};
document.getElementById('pomo-reset').onclick = () => {
  pomoRunning = false;
  pomoIsBreak = !pomoIsBreak;
  pomoSeconds = (pomoIsBreak ? 5 : 25) * 60;
  renderPomo();
};

// Tema, Mobile Sidebar e Export/Import
document.getElementById('btn-toggle-theme').onclick = () => {
  studyState.toggleTheme();
  applyTheme();
};
document.getElementById('btn-open-sidebar').onclick = () => sidebarEl.classList.add('open');
document.getElementById('btn-close-sidebar').onclick = () => sidebarEl.classList.remove('open');

document.getElementById('btn-export-progress').onclick = () => {
  const blob = new Blob([studyState.exportJSON()], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `progresso-cc08-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
};

document.getElementById('input-import-progress').onchange = async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    studyState.importJSON(await file.text());
    applyTheme();
    router();
  } catch (err) {
    alert('Não foi possível importar o arquivo JSON: ' + err.message);
  }
};

// Inicializacao
applyIcons();
applyTheme();
renderPomo();
studyState.subscribe(updateSidebarCounts);
window.addEventListener('hashchange', router);
router();
