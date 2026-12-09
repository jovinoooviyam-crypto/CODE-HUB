
/* ==========================================
   TEAM UNITY - ARTIST PROFILE SYSTEM
========================================== */


/* ==========================================
   ARTIST DATABASE
   Add new artists inside this array.
========================================== */

const artists = [

  {
    id: 1,
    name: "Arun Kumar",
    initials: "AK",
    photo: "",
    art: "Parai",
    experience: 5,
    location: "Chennai",

    skills: [
      "Parai Performance",
      "Traditional Beats",
      "Stage Performance",
      "Team Coordination",
      "Folk Music",
      "Teaching"
    ],

    description:
      "Traditional Parai artist with five years of experience. Passionate about preserving Tamil folk arts and sharing traditional knowledge with younger generations.",

    availability: "Available for events"
  },

  {
    id: 2,
    name: "Karthik Raj",
    initials: "KR",
    photo: "",
    art: "Dance",
    experience: 3,
    location: "Chennai",

    skills: [
      "Folk Dance",
      "Stage Performance",
      "Choreography",
      "Team Coordination",
      "Training",
      "Cultural Events"
    ],

    description:
      "A passionate folk dancer interested in traditional performances and cultural education.",

    availability: "Available for workshops"
  },

  {
    id: 3,
    name: "Priya Devi",
    initials: "PD",
    photo: "",
    art: "Music",
    experience: 7,
    location: "Coimbatore",

    skills: [
      "Folk Music",
      "Vocal Training",
      "Stage Performance",
      "Traditional Music",
      "Teaching",
      "Music Direction"
    ],

    description:
      "Experienced traditional music artist with a passion for teaching and preserving cultural music.",

    availability: "Available for events"
  }

];


/* ==========================================
   DOM ELEMENTS
========================================== */

const artistCard = document.getElementById("artistCard");

const artistPhoto = document.getElementById("artistPhoto");
const artistInitials = document.getElementById("artistInitials");

const artistName = document.getElementById("artistName");
const artistExperience = document.getElementById("artistExperience");
const artistSkills = document.getElementById("artistSkills");

const artistArt = document.getElementById("artistArt");
const artistLocation = document.getElementById("artistLocation");

const currentArtist = document.getElementById("currentArtist");
const totalArtists = document.getElementById("totalArtists");

const searchInput = document.getElementById("artistSearch");
const artFilter = document.getElementById("artFilter");
const experienceFilter = document.getElementById("experienceFilter");

const searchResult = document.getElementById("searchResult");

const prevButton = document.getElementById("prevArtist");
const nextButton = document.getElementById("nextArtist");

const infoButton = document.getElementById("infoButton");
const infoOverlay = document.getElementById("infoOverlay");
const closeInfo = document.getElementById("closeInfo");


/* ==========================================
   STATE
========================================== */

let filteredArtists = [...artists];

let currentIndex = 0;


/* ==========================================
   EXPERIENCE FILTER
========================================== */

function matchesExperience(experience, filter) {

  if (filter === "beginner") {
    return experience >= 0 && experience <= 2;
  }

  if (filter === "intermediate") {
    return experience >= 3 && experience <= 5;
  }

  if (filter === "advanced") {
    return experience >= 6;
  }

  return true;
}


/* ==========================================
   SEARCH AND FILTER
========================================== */

function filterArtists() {

  const searchValue = searchInput.value
    .trim()
    .toLowerCase();

  const selectedArt = artFilter.value;
  const selectedExperience = experienceFilter.value;

  filteredArtists = artists.filter(artist => {

    const searchableText = [
      artist.name,
      artist.art,
      artist.location,
      artist.description,
      ...artist.skills
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(searchValue);

    const matchesArt =
      !selectedArt ||
      artist.art.toLowerCase() === selectedArt.toLowerCase();

    const matchesExperienceFilter =
      matchesExperience(
        artist.experience,
        selectedExperience
      );

    return (
      matchesSearch &&
      matchesArt &&
      matchesExperienceFilter
    );

  });

  currentIndex = 0;

  renderArtist();

}


/* ==========================================
   DISPLAY ARTIST
========================================== */

function renderArtist() {

  totalArtists.textContent =
    String(filteredArtists.length).padStart(2, "0");

  searchResult.textContent =
    `${filteredArtists.length} artist(s) found`;

  if (filteredArtists.length === 0) {

    artistCard.style.display = "none";

    document.querySelector(".artist-empty")?.remove();

    const emptyMessage = document.createElement("div");

    emptyMessage.className = "artist-empty";

    emptyMessage.textContent =
      "No artists found. Try another search or filter.";

    document.querySelector(".artist-stage")
      .appendChild(emptyMessage);

    prevButton.style.display = "none";
    nextButton.style.display = "none";
    infoButton.style.display = "none";

    currentArtist.textContent = "00";

    return;
  }

  document.querySelector(".artist-empty")?.remove();

  artistCard.style.display = "";

  prevButton.style.display = "";
  nextButton.style.display = "";
  infoButton.style.display = "";

  const artist = filteredArtists[currentIndex];

  /* NAME */

  artistName.textContent = artist.name;

  /* INITIALS */

  artistInitials.textContent = artist.initials;

  /* PROFILE PHOTO */

  if (artist.photo && artist.photo.trim() !== "") {

    artistPhoto.style.backgroundImage =
      `url("${artist.photo}")`;

    artistPhoto.classList.add("has-image");

  } else {

    artistPhoto.style.backgroundImage = "none";

    artistPhoto.classList.remove("has-image");

  }

  /* EXPERIENCE */

  artistExperience.textContent = artist.experience;

  /* ART FORM */

  artistArt.textContent = artist.art;

  /* LOCATION */

  artistLocation.textContent = artist.location;

  /* SKILLS */

  artistSkills.innerHTML = "";

  artist.skills.forEach(skill => {

    const pill = document.createElement("div");

    pill.className = "skill-pill";

    const skillText = document.createElement("span");
    skillText.textContent = skill;

    const dot = document.createElement("span");
    dot.className = "skill-dot";

    pill.append(skillText, dot);

    artistSkills.appendChild(pill);

  });

  /* COUNTER */

  currentArtist.textContent =
    String(currentIndex + 1).padStart(2, "0");

  /* INFO POPUP DATA */

  document.getElementById("infoArtistName").textContent =
    artist.name;

  document.getElementById("artistDescription").textContent =
    artist.description;

  document.getElementById("artistAvailability").textContent =
    artist.availability;

}


/* ==========================================
   NEXT ARTIST
========================================== */

function nextArtist() {

  if (filteredArtists.length <= 1) return;

  currentIndex =
    (currentIndex + 1) % filteredArtists.length;

  renderArtist();

}


/* ==========================================
   PREVIOUS ARTIST
========================================== */

function previousArtist() {

  if (filteredArtists.length <= 1) return;

  currentIndex =
    (currentIndex - 1 + filteredArtists.length)
    % filteredArtists.length;

  renderArtist();

}


/* ==========================================
   BUTTON EVENTS
========================================== */

nextButton.addEventListener("click", nextArtist);

prevButton.addEventListener("click", previousArtist);


/* ==========================================
   SEARCH EVENTS
========================================== */

searchInput.addEventListener("input", filterArtists);

artFilter.addEventListener("change", filterArtists);

experienceFilter.addEventListener("change", filterArtists);


/* ==========================================
   RESET FILTERS
========================================== */

document.getElementById("resetFilters")
  .addEventListener("click", () => {

    searchInput.value = "";

    artFilter.value = "";

    experienceFilter.value = "";

    filteredArtists = [...artists];

    currentIndex = 0;

    renderArtist();

  });


/* ==========================================
   INFORMATION POPUP
========================================== */

infoButton.addEventListener("click", () => {

  infoOverlay.classList.add("active");

});

closeInfo.addEventListener("click", () => {

  infoOverlay.classList.remove("active");

});

infoOverlay.addEventListener("click", event => {

  if (event.target === infoOverlay) {

    infoOverlay.classList.remove("active");

  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    infoOverlay.classList.remove("active");

  }

});


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuBtn = document.getElementById("menuBtn");

const mobileNav = document.getElementById("mobileNav");

menuBtn.addEventListener("click", () => {

  const isOpen = mobileNav.classList.toggle("active");

  menuBtn.setAttribute("aria-expanded", isOpen);

  menuBtn.setAttribute(
    "aria-label",
    isOpen ? "Close Navigation" : "Open Navigation"
  );

  menuBtn.textContent = isOpen ? "✕" : "☰";

});

mobileNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    mobileNav.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.textContent = "☰";

  });

});


/* ==========================================
   MOBILE SWIPE SUPPORT
========================================== */

let touchStartX = 0;

const artistStage = document.querySelector(".artist-stage");

artistStage.addEventListener("touchstart", event => {

  touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


artistStage.addEventListener("touchend", event => {

  const touchEndX = event.changedTouches[0].screenX;

  const difference = touchEndX - touchStartX;

  if (Math.abs(difference) < 50) return;

  if (difference < 0) {

    nextArtist();

  } else {

    previousArtist();

  }

}, { passive: true });


/* ==========================================
   INITIALIZE
========================================== */

renderArtist();
