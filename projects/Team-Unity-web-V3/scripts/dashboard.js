import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Use the same Supabase project and publishable key as scripts/register.js.
// A publishable/anon key is intended for browser use. Never put a service_role key here.
const SUPABASE_URL = "https://wtyqoamsuhpxhvminyil.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jZplcvsUaiYgHRWvGzmhmQ_jE4OB3Pp";
const LOGIN_URL = "login.html";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const loadingScreen = document.getElementById("loadingScreen");
const toast = document.getElementById("toast");
let currentUser = null;
let profile = {};

const fields = [
  "username","registration_type","full_name","date_of_birth","blood_group",
  "contact_number","whatsapp_number","emergency_number","gender","address",
  "profession","other_profession","school_name","school_year","college_name",
  "college_year","work_role","interested_art_form","known_art_forms",
  "prior_experience","experience_details","specialisation","previous_organization",
  "organization_name","other_skills","portfolio_link","additional_information",
  "availability","outreach_availability","previous_events","previous_event_details"
];

function notify(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  window.clearTimeout(notify.timer);
  notify.timer = window.setTimeout(() => toast.classList.remove("show"), 3600);
}

function text(value, fallback = "Not provided") {
  return value !== undefined && value !== null && String(value).trim() !== ""
    ? String(value)
    : fallback;
}

function safeInitials(name) {
  return String(name || "TU").trim().split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase() || "TU";
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function showView(name) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === name));
  const activeButton = document.querySelector(`.nav-item[data-view="${name}"]`);
  document.getElementById("breadcrumbCurrent").textContent = activeButton?.textContent.trim() || "Overview";
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setFormValues(form, data) {
  for (const [key, value] of Object.entries(data)) {
    const control = form.elements.namedItem(key);
    if (!control) continue;
    if (key === "art_form" && control instanceof RadioNodeList) continue;
    if (control instanceof RadioNodeList) continue;
    if (control.type === "checkbox") control.checked = Boolean(value);
    else if (control.tagName === "SELECT" && value && ![...control.options].some(option => option.value === value)) {
      control.value = "";
    } else {
      control.value = value ?? "";
    }
  }
}

function fillCheckboxes(name, selectedValues = []) {
  const selected = new Set(Array.isArray(selectedValues) ? selectedValues : []);
  document.querySelectorAll(`input[name="${name}"]`).forEach(input => input.checked = selected.has(input.value));
}

function populateForms() {
  const profileForm = document.getElementById("profileForm");
  const artForm = document.getElementById("artForm");
  const availabilityForm = document.getElementById("availabilityForm");
  setFormValues(profileForm, profile);
  setFormValues(artForm, profile);
  setFormValues(availabilityForm, profile);
  fillCheckboxes("art_form", profile.art_form || []);
  document.getElementById("profileEmail").value = currentUser.email || "";
}

function renderOverview() {
  const name = text(profile.full_name, currentUser.email?.split("@")[0] || "Member");
  document.getElementById("welcomeName").textContent = name.split(" ")[0];
  const initials = safeInitials(name);
  document.getElementById("topAvatar").textContent = initials;
  document.getElementById("statType").textContent = text(profile.registration_type, "Not added");
  document.getElementById("registrationTypeTag").textContent = text(profile.registration_type, "Member");
  document.getElementById("statArts").textContent = Array.isArray(profile.art_form) ? profile.art_form.length : 0;

  const verified = Boolean(currentUser.email_confirmed_at);
  document.getElementById("statEmail").textContent = verified ? "Verified" : "Unverified";
  const status = document.getElementById("verificationStatus");
  status.textContent = verified ? "Email verified" : "Not verified";
  status.classList.toggle("unverified", !verified);
  document.getElementById("accountEmail").textContent = currentUser.email || "No email available";

  const overviewItems = [
    ["Full name", profile.full_name],
    ["Username", profile.username],
    ["Contact number", profile.contact_number],
    ["Profession", profile.profession],
    ["Date of birth", profile.date_of_birth],
    ["Blood group", profile.blood_group]
  ];
  document.getElementById("overviewDetails").innerHTML = overviewItems.map(([label, value]) =>
    `<div class="detail-item"><span>${escapeHTML(label)}</span><strong>${escapeHTML(text(value))}</strong></div>`
  ).join("");

  const arts = Array.isArray(profile.art_form) ? profile.art_form : [];
  document.getElementById("overviewArts").innerHTML = arts.length
    ? arts.map(art => `<span class="interest-chip">${escapeHTML(art)}</span>`).join("")
    : '<span class="empty-note">No art forms added yet.</span>';
  document.getElementById("overviewAvailability").textContent = text(profile.availability);
}

async function loadMember() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    window.location.replace(LOGIN_URL);
    return;
  }
  currentUser = data.user;
  profile = { ...(currentUser.user_metadata || {}) };
  populateForms();
  renderOverview();
  loadingScreen.classList.add("hidden");
}

async function saveMetadata(form, extra = {}) {
  const submitButton = form.querySelector('button[type="submit"]');
  const originalLabel = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "Saving…";

  try {
    const updates = {};
    for (const key of fields) {
      const control = form.elements.namedItem(key);
      if (!control || control instanceof RadioNodeList) continue;
      if (control.type === "checkbox") updates[key] = control.checked;
      else updates[key] = control.value.trim();
    }
    Object.assign(updates, extra);

    // Keep all existing metadata keys (including any fields added later).
    const mergedMetadata = { ...(currentUser.user_metadata || {}), ...updates };
    const { data, error } = await supabase.auth.updateUser({ data: mergedMetadata });
    if (error) throw error;

    currentUser = data.user;
    profile = { ...(currentUser.user_metadata || {}) };
    populateForms();
    renderOverview();
    notify("Your profile has been updated successfully.");
  } catch (error) {
    console.error("Profile update failed:", error);
    notify(error.message || "Could not save your changes. Please try again.", true);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalLabel;
  }
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.view));
});
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.go));
});
document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  saveMetadata(event.currentTarget);
});
document.getElementById("artForm").addEventListener("submit", event => {
  event.preventDefault();
  const selectedArts = [...document.querySelectorAll('input[name="art_form"]:checked')].map(input => input.value);
  saveMetadata(event.currentTarget, { art_form: selectedArts });
});
document.getElementById("availabilityForm").addEventListener("submit", event => {
  event.preventDefault();
  saveMetadata(event.currentTarget);
});

document.getElementById("passwordForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const newPassword = form.elements.new_password.value;
  const confirmPassword = form.elements.confirm_password.value;
  if (newPassword.length < 8) return notify("Your new password must contain at least 8 characters.", true);
  if (newPassword !== confirmPassword) return notify("The passwords do not match.", true);

  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "Updating…";
  try {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
    form.reset();
    notify("Your password has been updated.");
  } catch (error) {
    notify(error.message || "Could not update password.", true);
  } finally {
    button.disabled = false;
    button.textContent = "Update password";
  }
});

async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) return notify(error.message, true);
  window.location.replace(LOGIN_URL);
}
document.getElementById("logoutButton").addEventListener("click", logout);
document.getElementById("logoutButtonSecondary").addEventListener("click", logout);

document.getElementById("year").textContent = new Date().getFullYear();
supabase.auth.onAuthStateChange((event, session) => {
  if (event === "SIGNED_OUT" || !session) window.location.replace(LOGIN_URL);
});

loadMember().catch(error => {
  console.error("Dashboard initialization failed:", error);
  notify("Unable to load your dashboard. Please sign in again.", true);
  loadingScreen.classList.add("hidden");
});