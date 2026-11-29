// app.js - Shared Page Controllers for Landing, Exam Library, Resources & Profile

import { initLayout } from './navigation.js';
import { EXAM_CATALOG, DOMAINS, escapeHtml, showToast } from './utilities.js';
import {
  getBestScoreForExam,
  getLatestResultForExam,
  getActiveExamProgress,
  getUserProfile,
  saveUserProfile,
  getPreferences,
  savePreferences,
  resetAllLocalProgress,
  exportProgressJSON,
  importProgressJSON,
  getExamHistory
} from './storage.js';

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'landing') {
    initLayout('Claude CCAR-F Mock Exam Academy');
    initLandingPage();
  } else if (page === 'exams') {
    initLayout('Mock Examination Library (10 Full Sets)');
    initExamsLibrary();
  } else if (page === 'resources') {
    initLayout('Learning Resources & Study Guide');
    initResourcesPage();
  } else if (page === 'profile') {
    initLayout('Candidate Profile, Preferences & Data Backup');
    initProfilePage();
  }
});

function initLandingPage() {
  const domainsGrid = document.getElementById('landing-domains-grid');
  if (domainsGrid) {
    domainsGrid.innerHTML = DOMAINS.map((d, i) => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
          <span class="badge badge-indigo">Domain 0${i + 1}</span>
          <span class="badge badge-cyan">${d.weight} Questions (${d.pct})</span>
        </div>
        <h3 style="font-size:1.05rem;margin-bottom:0.4rem;"><i class="fas ${d.icon}" style="color:var(--indigo-500);margin-right:0.4rem;"></i>${escapeHtml(d.name)}</h3>
        <p style="font-size:0.86rem;color:var(--text-secondary);">Evaluated across all 10 mock exams with realistic enterprise production scenarios.</p>
      </div>
    `).join('');
  }

  const previewGrid = document.getElementById('landing-exams-preview');
  if (previewGrid) {
    previewGrid.innerHTML = EXAM_CATALOG.map(e => `
      <div class="card" style="padding:1.15rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
          <span class="exam-num-badge">${e.code}</span>
          <span class="badge badge-neutral">${e.difficulty}</span>
        </div>
        <h4 style="font-size:0.98rem;margin-bottom:0.35rem;">${escapeHtml(e.title)}</h4>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:0.75rem;">${escapeHtml(e.description)}</p>
        <a href="exam.html?exam=${e.id}" class="btn btn-secondary btn-sm">Launch ${e.code}</a>
      </div>
    `).join('');
  }

  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });
}

function initExamsLibrary() {
  const grid = document.getElementById('exams-library-grid');
  const diffFilter = document.getElementById('lib-filter-difficulty');
  const statusFilter = document.getElementById('lib-filter-status');
  const catFilter = document.getElementById('lib-filter-category');

  function render() {
    const diff = diffFilter.value;
    const status = statusFilter.value;
    const cat = catFilter.value;

    const filtered = EXAM_CATALOG.filter(exam => {
      const best = getBestScoreForExam(exam.id);
      const inProg = getActiveExamProgress(exam.id);
      const isCompleted = best !== null;

      if (diff && exam.difficulty !== diff) return false;
      if (cat && exam.category !== cat) return false;
      if (status === 'completed' && !isCompleted) return false;
      if (status === 'in-progress' && !inProg) return false;
      if (status === 'not-started' && (isCompleted || inProg)) return false;
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:2.5rem;">No mock exams match the selected filters.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(exam => {
      const best = getBestScoreForExam(exam.id);
      const latest = getLatestResultForExam(exam.id);
      const inProg = getActiveExamProgress(exam.id);

      let statusBadge = `<span class="badge badge-neutral">Not Started</span>`;
      if (best !== null) statusBadge = `<span class="badge badge-success"><i class="fas fa-check-circle"></i> Completed</span>`;
      else if (inProg) statusBadge = `<span class="badge badge-warning"><i class="fas fa-clock"></i> In Progress</span>`;

      const diffBadge = exam.difficulty === 'Hard' ? 'badge-danger' : (exam.difficulty === 'Medium' ? 'badge-warning' : 'badge-success');

      return `
        <div class="exam-card">
          <div>
            <div class="exam-card-top">
              <span class="exam-num-badge">${exam.code}</span>
              <div style="display:flex;gap:0.4rem;">
                <span class="badge ${diffBadge}">${exam.difficulty}</span>
                ${statusBadge}
              </div>
            </div>
            <h3 class="exam-card-title">${escapeHtml(exam.title)}</h3>
            <div style="font-size:0.78rem;color:var(--indigo-500);font-weight:600;margin-top:0.2rem;">${escapeHtml(exam.category)}</div>
            <p class="exam-card-desc" style="margin-top:0.6rem;">${escapeHtml(exam.description)}</p>
          </div>

          <div>
            <div class="exam-meta-row">
              <span><i class="fas fa-list-ol"></i> ${exam.questionsCount} Questions</span>
              <span><i class="fas fa-hourglass-half"></i> ${exam.durationMinutes} Mins</span>
              <span><i class="fas fa-trophy"></i> Best: ${best !== null ? `${best}%` : '—'}</span>
            </div>

            <div class="exam-card-actions" style="margin-top:1rem;">
              <a href="exam.html?exam=${exam.id}" class="btn btn-primary btn-sm">
                <i class="fas fa-play"></i> ${inProg ? 'Resume Exam' : (best !== null ? 'Retake Exam' : 'Start Exam')}
              </a>
              ${latest ? `<a href="results.html?attempt=${encodeURIComponent(latest.attemptId)}" class="btn btn-secondary btn-sm"><i class="fas fa-chart-bar"></i> Review Results</a>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  [diffFilter, statusFilter, catFilter].forEach(el => el.addEventListener('change', render));
  render();
}

function initResourcesPage() {
  const recContainer = document.getElementById('weak-area-recommendations');
  if (!recContainer) return;

  const history = getExamHistory();
  if (history.length === 0) {
    recContainer.innerHTML = `<p style="color:var(--text-secondary);">Complete at least one mock examination to receive personalized domain study recommendations based on your accuracy.</p>`;
    return;
  }

  const domainStats = {};
  DOMAINS.forEach(d => { domainStats[d.name] = { correct: 0, total: 0 }; });
  history.forEach(att => {
    (att.domainBreakdown || []).forEach(db => {
      if (domainStats[db.domain]) {
        domainStats[db.domain].correct += db.correct;
        domainStats[db.domain].total += db.total;
      }
    });
  });

  const ranked = Object.entries(domainStats)
    .map(([domain, st]) => ({
      domain,
      pct: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0
    }))
    .sort((a, b) => a.pct - b.pct);

  recContainer.innerHTML = ranked.map(item => `
    <div class="domain-row">
      <div class="domain-row-header">
        <span>${escapeHtml(item.domain)} ${item.pct < 72 ? '<span class="badge badge-warning" style="margin-left:0.4rem;">Focus Area</span>' : '<span class="badge badge-success" style="margin-left:0.4rem;">Strong</span>'}</span>
        <span>${item.pct}% Accuracy</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${item.pct}%;"></div></div>
    </div>
  `).join('');
}

function initProfilePage() {
  const profile = getUserProfile();
  const prefs = getPreferences();

  const nameInput = document.getElementById('prof-display-name');
  const roleInput = document.getElementById('prof-role');
  const dateInput = document.getElementById('prof-target-date');
  const randQ = document.getElementById('pref-rand-q');
  const randO = document.getElementById('pref-rand-o');

  nameInput.value = profile.displayName || '';
  roleInput.value = profile.role || '';
  dateInput.value = profile.targetDate || '';
  randQ.checked = !!prefs.randomizeQuestions;
  randO.checked = !!prefs.randomizeOptions;

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    saveUserProfile({
      displayName: nameInput.value.trim() || 'Architect Candidate',
      role: roleInput.value.trim(),
      targetDate: dateInput.value
    });
    savePreferences({
      randomizeQuestions: randQ.checked,
      randomizeOptions: randO.checked
    });
    showToast('Profile and examination preferences saved to LocalStorage.', 'success');
    initLayout('Candidate Profile, Preferences & Data Backup');
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const jsonStr = exportProgressJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ccarf-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported examination history and progress as JSON.', 'success');
  });

  const importInput = document.getElementById('import-json-file');
  document.getElementById('btn-import-json').addEventListener('click', () => {
    const file = importInput.files[0];
    if (!file) {
      showToast('Please select a valid JSON backup file first.', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importProgressJSON(reader.result);
        showToast('Progress and history imported successfully! Reloading...', 'success');
        setTimeout(() => window.location.reload(), 1000);
      } catch (err) {
        showToast(err.message, 'error');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-open-reset-modal').addEventListener('click', () => {
    document.getElementById('reset-confirm-modal').classList.add('open');
  });
  document.getElementById('btn-cancel-reset').addEventListener('click', () => {
    document.getElementById('reset-confirm-modal').classList.remove('open');
  });
  document.getElementById('btn-confirm-reset').addEventListener('click', () => {
    resetAllLocalProgress();
    document.getElementById('reset-confirm-modal').classList.remove('open');
    showToast('All local progress has been reset.', 'info');
    setTimeout(() => window.location.reload(), 800);
  });

  document.getElementById('btn-run-diagnostics').addEventListener('click', runBrowserDiagnostics);
}

async function runBrowserDiagnostics() {
  const outEl = document.getElementById('diagnostics-output');
  outEl.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Validating all 10 exam JSON files (600 questions)...`;
  try {
    const allIds = new Set();
    let totalQ = 0;
    const reportLines = [];

    for (const exam of EXAM_CATALOG) {
      const res = await fetch(exam.file);
      if (!res.ok) throw new Error(`HTTP ${res.status} loading ${exam.file}`);
      const questions = await res.json();
      if (questions.length !== 60) {
        throw new Error(`${exam.file} has ${questions.length} questions instead of 60.`);
      }
      questions.forEach(q => {
        if (allIds.has(q.id)) throw new Error(`Duplicate ID detected: ${q.id}`);
        allIds.add(q.id);
        if (!Array.isArray(q.options) || q.options.length !== 4) {
          throw new Error(`Question ${q.id} does not have 4 options.`);
        }
        if (!Array.isArray(q.correctAnswers) || q.correctAnswers.length === 0) {
          throw new Error(`Question ${q.id} has missing correctAnswers.`);
        }
      });
      totalQ += questions.length;
      reportLines.push(`✔ ${exam.code} (${exam.file}): 60 questions verified`);
    }

    outEl.innerHTML = `
      <div style="color:var(--success-text);font-weight:700;margin-bottom:0.5rem;">
        <i class="fas fa-check-circle"></i> Validation Passed: ${totalQ} unique questions verified across 10 exams!
      </div>
      <pre class="mono" style="font-size:0.78rem;background:var(--bg-tertiary);padding:0.75rem;border-radius:var(--radius-sm);overflow-x:auto;">${reportLines.join('\n')}</pre>
    `;
  } catch (err) {
    outEl.innerHTML = `<div style="color:var(--danger-text);font-weight:700;"><i class="fas fa-times-circle"></i> Validation Error: ${escapeHtml(err.message)}</div>`;
  }
}
