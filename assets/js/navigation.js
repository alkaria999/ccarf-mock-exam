// navigation.js - Shared Sidebar, Topbar, Theme Switcher & Footer injection

import { getTheme, setTheme, getUserProfile } from './storage.js';
import { escapeHtml } from './utilities.js';

const NAV_ITEMS = [
  { href: 'index.html', icon: 'fa-home', label: 'Home & Overview' },
  { href: 'dashboard.html', icon: 'fa-chart-line', label: 'Analytics Dashboard' },
  { href: 'exams.html', icon: 'fa-layer-group', label: 'Mock Exam Library' },
  { href: 'review.html', icon: 'fa-search', label: 'Question Bank & Review' },
  { href: 'resources.html', icon: 'fa-book-open', label: 'Learning Resources' },
  { href: 'profile.html', icon: 'fa-sliders-h', label: 'Profile & Settings' }
];

export function initLayout(pageTitle = 'Claude CCAR-F Mock Exam Academy') {
  const currentTheme = getTheme();
  setTheme(currentTheme);

  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const profile = getUserProfile();
  const initials = (profile.displayName || 'AC')
    .split(' ')
    .map(p => p[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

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
        ${NAV_ITEMS.map(item => `
          <a href="${item.href}" class="nav-link ${currentFile === item.href ? 'active' : ''}">
            <i class="fas ${item.icon}"></i>
            <span>${item.label}</span>
          </a>
        `).join('')}
      </nav>
      <div class="sidebar-footer">
        <a href="profile.html" class="user-pill" title="Manage Profile & Data">
          <div class="user-avatar">${escapeHtml(initials)}</div>
          <div style="overflow:hidden;">
            <div style="font-size:0.84rem;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${escapeHtml(profile.displayName)}
            </div>
            <div style="font-size:0.72rem;color:var(--text-muted);">Local Candidate Profile</div>
          </div>
        </a>
      </div>
    `;
  }

  const topbarContainer = document.getElementById('app-topbar');
  if (topbarContainer) {
    topbarContainer.innerHTML = `
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle Menu">
          <i class="fas fa-bars"></i>
        </button>
        <div>
          <h1 style="font-size:1.08rem;font-weight:700;color:var(--text-primary);">${escapeHtml(pageTitle)}</h1>
        </div>
      </div>
      <div class="topbar-actions">
        <a href="exams.html" class="btn btn-primary btn-sm">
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
          <a href="exams.html">10 Mock Exams</a>
          <a href="review.html">600-Question Bank</a>
          <a href="resources.html">Official Docs</a>
          <a href="profile.html">Backup &amp; Settings</a>
        </div>
      </div>
    `;
  }

  const menuBtn = document.getElementById('mobile-menu-toggle');
  if (menuBtn && sidebarContainer) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebarContainer.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (sidebarContainer.classList.contains('open') && !sidebarContainer.contains(e.target) && e.target !== menuBtn) {
        sidebarContainer.classList.remove('open');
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
