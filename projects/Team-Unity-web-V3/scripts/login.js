import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://wtyqoamsuhpxhvminyil.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jZplcvsUaiYgHRWvGzmhmQ_jE4OB3Pp';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const loginForm = document.querySelector('#loginForm');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const message = document.querySelector('#formMessage');
const submitButton = loginForm?.querySelector('[type="submit"]');

function showMessage(text, type = 'error') {
  if (!message) return;
  message.textContent = text;
  message.className = `form-message ${type}`;
}

if (loginForm && emailInput && passwordInput) {
  loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (!email || !password) return showMessage('Enter your email and password.');
    submitButton.disabled = true;
    if (submitButton) submitButton.textContent = 'Signing in…';
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      showMessage(error.message || 'Unable to sign in. Check your details and try again.');
      submitButton.disabled = false;
      if (submitButton) submitButton.textContent = 'Sign in';
      return;
    }
    if (!data.session) {
      showMessage('Please verify your email address before signing in.');
      submitButton.disabled = false;
      if (submitButton) submitButton.textContent = 'Sign in';
      return;
    }
    window.location.replace('dashboard.html');
  });
}

const forgotLink = document.querySelector('#forgotPassword');
forgotLink?.addEventListener('click', async event => {
  event.preventDefault();
  const email = emailInput?.value.trim();
  if (!email) return showMessage('Enter your email address first, then select Forgot password.');
  const redirectTo = new URL('login.html', window.location.href).href;
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) return showMessage(error.message);
  showMessage('Password reset instructions have been sent if this email belongs to an account.', 'success');
});

// If Supabase redirects back with a recovery session, allow the user to set a new password.
supabase.auth.getSession().then(({ data: { session } }) => {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  if (session && params.get('type') === 'recovery') {
    const newPassword = prompt('Enter your new password (at least 8 characters):');
    if (!newPassword) return;
    if (newPassword.length < 8) return showMessage('Password must contain at least 8 characters.');
    supabase.auth.updateUser({ password: newPassword }).then(({ error }) => {
      if (error) showMessage(error.message);
      else showMessage('Password updated. You can now sign in.', 'success');
      history.replaceState(null, '', window.location.pathname + window.location.search);
    });
  }
});