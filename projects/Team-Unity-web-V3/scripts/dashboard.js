import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://wtyqoamsuhpxhvminyil.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jZplcvsUaiYgHRWvGzmhmQ_jE4OB3Pp';
const authStorage = {
  getItem: async (key) => localStorage.getItem(key) ?? sessionStorage.getItem(key),
  setItem: async (key, value) => {
    // Preserve the storage chosen by Remember me on the login page.
    if (sessionStorage.getItem(key) !== null && localStorage.getItem(key) === null) {
      sessionStorage.setItem(key, value);
    } else {
      localStorage.setItem(key, value);
    }
  },
  removeItem: async (key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  }
};
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storage: authStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

const $ = (selector) => document.querySelector(selector);
const profileFields = [
  ['Full name', 'full_name'], ['Username', 'username'], ['Email', 'email'],
  ['Date of birth', 'date_of_birth'], ['Blood group', 'blood_group'], ['Gender', 'gender'],
  ['Contact number', 'contact_number'], ['WhatsApp number', 'whatsapp_number'],
  ['Emergency number', 'emergency_number'], ['Address', 'address'], ['Profession', 'profession'],
  ['Other profession', 'other_profession'], ['School', 'school_name'], ['School year', 'school_year'],
  ['College', 'college_name'], ['College year', 'college_year'], ['Work role', 'work_role'],
  ['Art forms', 'art_form'], ['Interested art form', 'interested_art_form'],
  ['Known art forms', 'known_art_forms'], ['Prior experience', 'prior_experience'],
  ['Experience details', 'experience_details'], ['Specialisation', 'specialisation'],
  ['Previously part of an organisation', 'previous_organization'], ['Organisation name', 'organization_name'],
  ['Other skills', 'other_skills'], ['Portfolio', 'portfolio_link'],
  ['Additional information', 'additional_information'], ['Availability', 'availability'],
  ['Outreach availability', 'outreach_availability'], ['Previous events', 'previous_events'],
  ['Previous event details', 'previous_event_details'], ['Registered on', 'created_at']
];
const editableFields = [
  'full_name','date_of_birth','blood_group','gender','contact_number','whatsapp_number',
  'emergency_number','address','profession','other_profession','school_name','school_year',
  'college_name','college_year','work_role','interested_art_form','known_art_forms','other_skills',
  'portfolio_link','additional_information'
];
let currentUser;
let currentProfile;

function showMessage(element, message, type = '') {
  element.textContent = message;
  element.className = `inline-message ${type}`.trim();
}
function displayValue(value) {
  if (Array.isArray(value)) return value.length ? value.join(', ') : 'Not provided';
  if (value === null || value === undefined || value === '') return 'Not provided';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}
function initials(name = 'Team Unity') {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() || '').join('') || 'TU';
}
function renderProfile(profile) {
  const container = $('#profileDetails');
  container.replaceChildren();
  profileFields.forEach(([label, key]) => {
    if (!(key in profile)) return;
    const item = document.createElement('div');
    item.className = 'detail-item';
    const title = document.createElement('span');
    title.textContent = label;
    const value = document.createElement('strong');
    value.textContent = displayValue(profile[key]);
    item.append(title, value);
    container.append(item);
  });
}
function fillEditForm(profile) {
  const form = $('#profileForm');
  editableFields.forEach(key => {
    const field = form.elements.namedItem(key);
    if (field) field.value = profile[key] ?? '';
  });
}
function setConditionalProfessionFields() {
  const profession = $('#profileForm').elements.profession.value;
  const fields = {
    School: ['school_name','school_year'], College: ['college_name','college_year'],
    Work: ['work_role'], Others: ['other_profession']
  };
  const relevant = fields[profession] || [];
  ['other_profession','school_name','school_year','college_name','college_year','work_role'].forEach(key => {
    const field = $('#profileForm').elements.namedItem(key);
    if (!field) return;
    field.disabled = !relevant.includes(key);
    if (field.disabled) field.value = '';
  });
}
async function loadDashboard() {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (!session) {
    window.location.replace('login.html');
    return;
  }
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    await supabase.auth.signOut();
    window.location.replace('login.html');
    return;
  }
  currentUser = user;
  const { data, error } = await supabase.from('registrations').select('*').eq('user_id', user.id).single();
  if (error) {
    if (error.code === 'PGRST116') throw new Error('Your account is signed in, but its member registration was not found. Please contact TEAM UNITY support.');
    throw error;
  }
  currentProfile = data;
  const name = data.full_name || user.email || 'Member';
  $('#welcomeTitle').textContent = `Welcome back, ${name.split(' ')[0]}`;
  $('#sidebarName').textContent = name;
  $('#sidebarRole').textContent = (data.registration_type || 'Member').toUpperCase();
  $('#sidebarAvatar').textContent = initials(name);
  $('#statType').textContent = data.registration_type || 'Member';
  $('#statSince').textContent = data.created_at ? new Date(data.created_at).toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'}) : '—';
  renderProfile(data);
  fillEditForm(data);
  setConditionalProfessionFields();
}

$('#editProfileButton').addEventListener('click', () => {
  $('#profileDetails').hidden = true;
  $('#profileForm').hidden = false;
  $('#editProfileButton').hidden = true;
  showMessage($('#profileMessage'), '');
});
$('#cancelEditButton').addEventListener('click', () => {
  fillEditForm(currentProfile);
  setConditionalProfessionFields();
  $('#profileForm').hidden = true;
  $('#profileDetails').hidden = false;
  $('#editProfileButton').hidden = false;
});
$('#profileForm').elements.profession.addEventListener('change', setConditionalProfessionFields);
$('#profileForm').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = $('#saveProfileButton');
  if (!form.reportValidity()) return;
  const updates = { other_profession: null, school_name: null, school_year: null, college_name: null, college_year: null, work_role: null };
  editableFields.forEach(key => {
    const field = form.elements.namedItem(key);
    if (field && !field.disabled) updates[key] = field.value.trim() || null;
  });
  for (const key of ['contact_number','whatsapp_number','emergency_number']) {
    if (updates[key] && !/^\d{10}$/.test(updates[key])) {
      showMessage($('#profileMessage'), 'Phone numbers must contain exactly 10 digits.', 'error');
      return;
    }
  }
  if (updates.profession === 'School' && (!updates.school_name || !updates.school_year)) return showMessage($('#profileMessage'), 'Enter your school name and school year.', 'error');
  if (updates.profession === 'College' && (!updates.college_name || !updates.college_year)) return showMessage($('#profileMessage'), 'Enter your college name and college year.', 'error');
  if (updates.profession === 'Work' && !updates.work_role) return showMessage($('#profileMessage'), 'Enter your work role.', 'error');
  if (updates.profession === 'Others' && !updates.other_profession) return showMessage($('#profileMessage'), 'Enter your profession.', 'error');
  button.disabled = true;
  button.textContent = 'Saving…';
  try {
    const { data, error } = await supabase.from('registrations').update(updates).eq('user_id', currentUser.id).select('*').single();
    if (error) throw error;
    currentProfile = data;
    renderProfile(data);
    $('#profileForm').hidden = true;
    $('#profileDetails').hidden = false;
    $('#editProfileButton').hidden = false;
    showMessage($('#profileMessage'), 'Your profile has been updated.', 'success');
  } catch (error) {
    showMessage($('#profileMessage'), error.message || 'Could not save your profile. Please try again.', 'error');
  } finally {
    button.disabled = false;
    button.textContent = 'Save changes';
  }
});

$('#passwordForm').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const password = form.elements.new_password.value;
  const confirm = form.elements.confirm_password.value;
  if (password.length < 8) return showMessage($('#passwordMessage'), 'Password must contain at least 8 characters.', 'error');
  if (password !== confirm) return showMessage($('#passwordMessage'), 'The passwords do not match.', 'error');
  const button = $('#changePasswordButton');
  button.disabled = true;
  button.textContent = 'Updating…';
  const { error } = await supabase.auth.updateUser({ password });
  button.disabled = false;
  button.textContent = 'Update password';
  if (error) return showMessage($('#passwordMessage'), error.message, 'error');
  form.reset();
  showMessage($('#passwordMessage'), 'Password updated successfully.', 'success');
});

$('#logoutButton').addEventListener('click', async () => {
  const button = $('#logoutButton');
  button.disabled = true;
  const { error } = await supabase.auth.signOut();
  if (error) {
    button.disabled = false;
    alert(`Could not log out: ${error.message}`);
    return;
  }
  window.location.replace('login.html');
});
$('#currentYear').textContent = new Date().getFullYear();

loadDashboard().catch(error => {
  console.error('Dashboard load error:', error);
  const content = $('#profileDetails');
  content.textContent = error.message || 'Unable to load your dashboard. Please sign in again.';
  content.className = 'loading-text';
});