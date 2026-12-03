// navigation.js - Shared Sidebar, Topbar, Theme Switcher & Footer injection

import { getTheme, setTheme } from './storage.js';
import { EXAM_CATALOG, QUESTION_COUNT, escapeHtml } from './utilities.js';

const NAV_ITEMS = [
  { href: 'index.html', icon: 'fa-home', label: 'Home & Overview' },
  { href: 'dashboard.html', icon: 'fa-chart-line', label: 'Progress Dashboard' },
  { href: 'tutorials.html', icon: 'fa-graduation-cap', label: 'Learning Guide' },
  { href: 'exams.html', icon: 'fa-layer-group', label: 'Mock Exam Library' },
  { href: 'review.html', icon: 'fa-search', label: 'Question Bank & Review' },
  { href: 'resources.html', icon: 'fa-book-open', label: 'Resources' }
];

export function initLayout(pageTitle = 'Claude CCAR-F Mock Exam Academy') {
  const currentTheme = getTheme();
  setTheme(currentTheme);

  const currentPage = (window.location.pathname.split('/').filter(Boolean).pop() || 'index').replace(/\.html$/, '');

  const sidebarContainer = document.getElementById('app-sidebar');
  if (sidebarContainer) {
    sidebarContainer.innerHTML = `
      <div class="sidebar-brand">
        <img src="assets/images/logo.svg" alt="Claude CCAR-F Academy Logo">
        <div class="brand-text">
          <span class="brand-title">CCAR-F Academy</span>
          <span class="brand-sub">Architecture Mock Portal</span>
        </div>
      </div>
      <nav class="sidebar-nav" aria-label="Primary Navigation">
        <div class="nav-section-label">Preparation Suite</div>
        ${NAV_ITEMS.map(item => {
          const active = `${currentPage}.html` === item.href;
          return `
            <a href="${item.href}" class="nav-link${active ? ' active' : ''}"${active ? ' aria-current="page"' : ''}>
              <i class="fas ${item.icon}" aria-hidden="true"></i>
              <span>${item.label}</span>
            </a>
          `;
        }).join('')}
      </nav>
    `;
  }

  const topbarContainer = document.getElementById('app-topbar');
  if (topbarContainer) {
    topbarContainer.innerHTML = `
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="app-sidebar">
          <i class="fas fa-bars"></i>
        </button>
        <div>
          <h1 style="font-size:1.08rem;font-weight:700;color:var(--text-primary);">${escapeHtml(pageTitle)}</h1>
        </div>
      </div>
      <div class="topbar-actions">
        <a href="https://buymeacoffee.com/alkaria999" target="_blank" rel="noopener" class="coffee-credit" title="Support the creator" aria-label="Buy the creator a coffee">
          <i class="fas fa-mug-hot" aria-hidden="true"></i>
          <span class="coffee-credit-text">by <strong>alkaria999</strong></span>
        </a>
        <a href="exams.html" class="btn btn-primary btn-sm" aria-label="Practice exams">
          <i class="fas fa-play"></i> <span>Practice Exams</span>
        </a>
        <button class="btn btn-secondary btn-sm" id="theme-toggle-btn" aria-label="Toggle Dark or Light Mode">
          <i class="fas ${currentTheme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>
          <span>${currentTheme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    `;
  }

  const footerContainer = document.getElementById('app-footer');
  if (footerContainer) {
    footerContainer.innerHTML = `
      <div style="max-width:1400px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1.25rem;align-items:center;">
        <div>
          <strong style="color:var(--text-primary);">Claude CCAR-F Mock Exam Academy</strong> &mdash; Master Anthropic Claude Certified Architect &ndash; Foundations.
          <div style="margin-top:0.3rem;font-size:0.8rem;">
            Independent educational practice platform. Not affiliated with, endorsed by, or sponsored by Anthropic, PBC.
          </div>
        </div>
        <div style="display:flex;gap:1.25rem;flex-wrap:wrap;">
          <a href="exams.html">${EXAM_CATALOG.length} Mock Exams</a>
          <a href="review.html">${QUESTION_COUNT}-Question Bank</a>
          <a href="resources.html">Official Docs</a>
          <a href="tutorials.html">Learning Guide</a>
        </div>
      </div>
    `;
  }

  const menuBtn = document.getElementById('mobile-menu-toggle');
  if (menuBtn && sidebarContainer) {
    function setMenu(open) {
      sidebarContainer.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open);
    }

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !sidebarContainer.classList.contains('open');
      setMenu(open);
      if (open) sidebarContainer.querySelector('.nav-link')?.focus();
    });
    document.addEventListener('click', (e) => {
      if (sidebarContainer.classList.contains('open') && !sidebarContainer.contains(e.target) && e.target !== menuBtn) {
        setMenu(false);
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && sidebarContainer.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = getTheme() === 'dark' ? 'light' : 'dark';
      setTheme(next);
      themeBtn.innerHTML = `<i class="fas ${next === 'dark' ? 'fa-sun' : 'fa-moon'}"></i><span>${next === 'dark' ? 'Light' : 'Dark'}</span>`;
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
    });
  }
}
