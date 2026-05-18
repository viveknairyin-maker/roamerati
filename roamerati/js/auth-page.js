/**
 * Login + Signup forms (auth.html only).
 * Uses Firebase Email/Password with client-side validation and user feedback.
 */
import { auth } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';
import { showAuthToast } from './auth-session.js';

/** Minimum password length (Firebase allows 6+; we enforce 8 for stronger passwords) */
const PASSWORD_MIN_LENGTH = 8;

/** Basic email shape check (Firebase still validates server-side) */
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function safeRedirectPath(raw) {
  if (!raw || typeof raw !== 'string') return 'index.html';
  const trimmed = raw.trim();
  if (trimmed.includes('://') || trimmed.startsWith('//')) return 'index.html';
  if (!trimmed.endsWith('.html')) return 'index.html';
  return trimmed;
}

function mapAuthError(err) {
  const code = err && err.code ? err.code : '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'That email is already registered. Try signing in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Use at least ' + PASSWORD_MIN_LENGTH + ' characters.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact support.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    default:
      return err && err.message ? err.message : 'Something went wrong. Please try again.';
  }
}

function setLoading(form, isLoading) {
  const submitBtn = form.querySelector('[type="submit"]');
  if (!submitBtn) return;
  submitBtn.disabled = isLoading;
  submitBtn.setAttribute('aria-busy', isLoading ? 'true' : 'false');
  submitBtn.classList.toggle('is-loading', isLoading);
}

function showInlineError(el, message) {
  if (!el) return;
  el.textContent = message || '';
  el.hidden = !message;
}

document.addEventListener('DOMContentLoaded', function () {
  const loginForm = document.getElementById('auth-login-form');
  const signupForm = document.getElementById('auth-signup-form');
  const tabLogin = document.getElementById('auth-tab-login');
  const tabSignup = document.getElementById('auth-tab-signup');
  const panelLogin = document.getElementById('auth-panel-login');
  const panelSignup = document.getElementById('auth-panel-signup');
  const errLogin = document.getElementById('auth-login-error');
  const errSignup = document.getElementById('auth-signup-error');

  function activateTab(which) {
    const isLogin = which === 'login';
    if (tabLogin) {
      tabLogin.classList.toggle('is-active', isLogin);
      tabLogin.setAttribute('aria-selected', isLogin ? 'true' : 'false');
    }
    if (tabSignup) {
      tabSignup.classList.toggle('is-active', !isLogin);
      tabSignup.setAttribute('aria-selected', !isLogin ? 'true' : 'false');
    }
    if (panelLogin) panelLogin.hidden = !isLogin;
    if (panelSignup) panelSignup.hidden = isLogin;
    showInlineError(errLogin, '');
    showInlineError(errSignup, '');
  }

  if (tabLogin) {
    tabLogin.addEventListener('click', function () {
      activateTab('login');
    });
  }
  if (tabSignup) {
    tabSignup.addEventListener('click', function () {
      activateTab('signup');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = loginForm.querySelector('[name="email"]').value.trim();
      const password = loginForm.querySelector('[name="password"]').value;
      showInlineError(errLogin, '');

      if (!isValidEmail(email)) {
        showInlineError(errLogin, 'Enter a valid email address.');
        return;
      }
      if (!password) {
        showInlineError(errLogin, 'Enter your password.');
        return;
      }

      setLoading(loginForm, true);
      signInWithEmailAndPassword(auth, email, password)
        .then(function () {
          showAuthToast('success', 'Signed in successfully.');
          const next = safeRedirectPath(new URLSearchParams(window.location.search).get('redirect'));
          window.location.href = next;
        })
        .catch(function (err) {
          showInlineError(errLogin, mapAuthError(err));
        })
        .finally(function () {
          setLoading(loginForm, false);
        });
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = signupForm.querySelector('[name="email"]').value.trim();
      const password = signupForm.querySelector('[name="password"]').value;
      const confirm = signupForm.querySelector('[name="password_confirm"]').value;
      showInlineError(errSignup, '');

      if (!isValidEmail(email)) {
        showInlineError(errSignup, 'Enter a valid email address.');
        return;
      }
      if (password.length < PASSWORD_MIN_LENGTH) {
        showInlineError(errSignup, 'Password must be at least ' + PASSWORD_MIN_LENGTH + ' characters.');
        return;
      }
      if (password !== confirm) {
        showInlineError(errSignup, 'Passwords do not match.');
        return;
      }

      setLoading(signupForm, true);
      createUserWithEmailAndPassword(auth, email, password)
        .then(function () {
          showAuthToast('success', 'Account created. You are now signed in.');
          const next = safeRedirectPath(new URLSearchParams(window.location.search).get('redirect'));
          window.location.href = next;
        })
        .catch(function (err) {
          showInlineError(errSignup, mapAuthError(err));
        })
        .finally(function () {
          setLoading(signupForm, false);
        });
    });
  }
});
