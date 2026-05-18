/**
 * Global auth session: navbar UI, logout, optional route protection.
 * Loaded as type="module" on every page (after DOM is parsed when using defer).
 */
import { auth } from './firebase-config.js';
import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';

/** Desktop + mobile navbar slots filled based on auth state */
const DESKTOP_SEL = '[data-navbar-auth-desktop]';
const MOBILE_SEL = '[data-navbar-auth-mobile]';

/** Only allow relative in-site redirects (no open redirects) */
function safeRedirectPath(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.includes('://') || trimmed.startsWith('//')) return null;
  if (!trimmed.endsWith('.html') && trimmed !== '' && trimmed !== '/') return null;
  return trimmed || 'index.html';
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function buildSignedOutNav() {
  return '<a href="auth.html" class="btn btn--ghost btn--sm">Sign In</a>';
}

function buildSignedInNav(email) {
  const safe = escapeHtml(email || 'Signed in');
  return (
    '<span class="nav-auth-cluster" role="group" aria-label="Account">' +
      '<span class="nav-auth-email" title="' + safe + '">' + safe + '</span>' +
      '<button type="button" class="btn btn--ghost btn--sm nav-auth-logout" aria-label="Log out">Log out</button>' +
    '</span>'
  );
}

function buildSignedOutNavMobile() {
  return '<a href="auth.html" class="btn btn--ghost" style="width:200px;justify-content:center;">Sign In</a>';
}

function buildSignedInNavMobile(email) {
  const safe = escapeHtml(email || 'Account');
  return (
    '<div class="nav-auth-cluster nav-auth-cluster--mobile">' +
      '<span class="nav-auth-email nav-auth-email--mobile" title="' + safe + '">' + safe + '</span>' +
      '<button type="button" class="btn btn--ghost nav-auth-logout" style="width:200px;justify-content:center;" aria-label="Log out">Log out</button>' +
    '</div>'
  );
}

function fillNavSlots(user) {
  document.querySelectorAll(DESKTOP_SEL).forEach(function (slot) {
    slot.innerHTML = user ? buildSignedInNav(user.email) : buildSignedOutNav();
  });
  document.querySelectorAll(MOBILE_SEL).forEach(function (slot) {
    slot.innerHTML = user ? buildSignedInNavMobile(user.email) : buildSignedOutNavMobile();
  });
}

/** Toast host (one per page) */
function ensureToastHost() {
  let host = document.getElementById('auth-toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'auth-toast-host';
    host.className = 'auth-toast-host';
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  return host;
}

/**
 * Public helper for auth-page.js — success/error banners
 * @param {'success'|'error'} type
 * @param {string} message
 */
export function showAuthToast(type, message) {
  const host = ensureToastHost();
  const el = document.createElement('div');
  el.className = 'auth-toast auth-toast--' + type;
  el.setAttribute('role', 'status');
  el.textContent = message;
  host.appendChild(el);
  requestAnimationFrame(function () {
    el.classList.add('auth-toast--visible');
  });
  window.setTimeout(function () {
    el.classList.remove('auth-toast--visible');
    window.setTimeout(function () {
      el.remove();
    }, 300);
  }, 4200);
}

function onAuthPage() {
  return /auth\.html/i.test(window.location.pathname);
}

function redirectIfAuthedOnAuthPage(user) {
  if (!user || !onAuthPage()) return;
  const next = safeRedirectPath(new URLSearchParams(window.location.search).get('redirect'));
  window.location.replace(next || 'index.html');
}

/** Event delegation: logout buttons are re-created on each auth state change */
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.nav-auth-logout');
  if (!btn) return;
  e.preventDefault();
  signOut(auth).catch(function (err) {
    console.error('Sign out failed', err);
    showAuthToast('error', 'Could not sign out. Please try again.');
  });
});

const requireAuth = document.documentElement.getAttribute('data-require-auth') === 'true';

if (requireAuth) {
  // Avoid flash of protected content before we know the user
  document.body.classList.add('auth-pending');
}

onAuthStateChanged(auth, function (user) {
  if (requireAuth) {
    if (!user) {
      const here = window.location.pathname.split('/').pop() || 'index.html';
      const target = 'auth.html?redirect=' + encodeURIComponent(here);
      window.location.replace(target);
      return;
    }
    document.body.classList.remove('auth-pending');
    document.body.classList.add('auth-ready');
  }

  fillNavSlots(user);
  redirectIfAuthedOnAuthPage(user);
});
