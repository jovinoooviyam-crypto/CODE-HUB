
/* ARTIST DATABASE */

const artists = [

  {
    id: 1,
    name: "Arun Kumar",
    initials: "AK",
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
      "Arun Kumar is a traditional Parai artist with five years of performance experience."
  },

  {
    id: 2,
    name: "Priya Devi",
    initials: "PD",
    art: "Dance",
    experience: 8,
    location: "Madurai",
    skills: [
      "Folk Dance",
      "Classical Dance",
      "Stage Performance",
      "Choreography",
      "Training",
      "Group Dance"
    ],
    description:
      "Priya Devi is a dance artist specializing in traditional and folk dance."
  },

  {
    id: 3,
    name: "Karthik Raj",
    initials: "KR",
    art: "Music",
    experience: 3,
    location: "Coimbatore",
    skills: [
      "Drumming",
      "Folk Music",
      "Rhythm",
      "Live Performance",
      "Music Theory",
      "Training"
    ],
    description:
      "Karthik Raj is a musician with experience in traditional and contemporary music."
  },

  {
    id: 4,
    name: "Meena Lakshmi",
    initials: "ML",
    art: "Singing",
    experience: 2,
    location: "Trichy",
    skills: [
      "Folk Singing",
      "Vocal Training",
      "Traditional Songs",
      "Stage Singing",
      "Voice Control",
      "Music"
    ],
    description:
      "Meena Lakshmi is a singer interested in traditional Tamil folk music."
  },

  {
    id: 5,
    name: "Vijay Anand",
    initials: "VA",
    art: "Painting",
    experience: 7,
    location: "Salem",
    skills: [
      "Portrait Art",
      "Traditional Art",
      "Sketching",
      "Digital Art",
      "Color Theory",
      "Illustration"
    ],
    description:
      "Vijay Anand is an experienced artist specializing in traditional and modern painting."
  }

];


/* VARIABLES */

let filteredArtists = [...artists];

let currentIndex = 0;

const artistCard = document.getElementById("artistCard");

const artistName = document.getElementById("artistName");
const artistInitials = document.getElementById("artistInitials");
const artistArt = document.getElementById("artistArt");
const artistLocation = document.getElementById("artistLocation");

const experienceBadge = document.getElementById("experienceBadge");

const skillsList = document.getElementById("skillsList");

const resultCount = document.getElementById("resultCount");

const noResults = document.getElementById("noResults");

const sliderIndicators =
  document.getElementById("sliderIndicators");


/* SKILL COLORS */

const skillColors = [
  "#d6d6d6",
  "#ed6565",
  "#62a77b",
  "#e6d34e",
  "#3978e8",
  "#a77be0"
];


/* EXPERIENCE CATEGORY */

function getExperienceLevel(years) {

  if (years <= 2) {
    return "beginner";
  }

  if (years <= 5) {
    return "intermediate";
  }

  return "expert";

}


/* DISPLAY ARTIST */

function showArtist(index) {

  if (!filteredArtists.length) return;

  currentIndex =
    (index + filteredArtists.length) % filteredArtists.length;

  const artist = filteredArtists[currentIndex];

  artistCard.classList.add("changing");

  setTimeout(() => {

    artistName.textContent = artist.name;

    artistInitials.textContent = artist.initials;

    artistArt.textContent = artist.art;

    artistLocation.textContent = artist.location;

    experienceBadge.textContent =
      artist.experience + " Years";

    // Generate skills

    skillsList.innerHTML = "";

    artist.skills.forEach((skill, index) => {

      const skillElement = document.createElement("div");

      skillElement.className = "skill";

      const skillText = document.createElement("span");
      skillText.textContent = skill;

      const dot = document.createElement("span");

      dot.className = "skill-dot";

      dot.style.background =
        skillColors[index % skillColors.length];

      skillElement.appendChild(skillText);
      skillElement.appendChild(dot);

      skillsList.appendChild(skillElement);

    });

    updateIndicators();

    artistCard.classList.remove("changing");

  }, 180);

}


/* SLIDER INDICATORS */

function updateIndicators() {

  sliderIndicators.innerHTML = "";

  filteredArtists.forEach((artist, index) => {

    const indicator = document.createElement("button");

    indicator.className =
      index === currentIndex
        ? "indicator active"
        : "indicator";

    indicator.setAttribute(
      "aria-label",
      "Show " + artist.name
    );

    indicator.addEventListener("click", () => {
      showArtist(index);
    });

    sliderIndicators.appendChild(indicator);

  });

}


/* NEXT ARTIST */

document.getElementById("nextBtn")
  .addEventListener("click", () => {

    showArtist(currentIndex + 1);

  });


/* PREVIOUS ARTIST */

document.getElementById("prevBtn")
  .addEventListener("click", () => {

    showArtist(currentIndex - 1);

  });


/* SEARCH AND FILTER */

function filterArtists() {

  const searchValue =
    document.getElementById("searchInput")
      .value.toLowerCase().trim();

  const artValue =
    document.getElementById("artFilter").value;

  const experienceValue =
    document.getElementById("experienceFilter").value;


  filteredArtists = artists.filter(artist => {

    const matchesSearch =

      artist.name.toLowerCase().includes(searchValue) ||

      artist.art.toLowerCase().includes(searchValue) ||

      artist.location.toLowerCase().includes(searchValue) ||

      artist.skills.some(skill =>
        skill.toLowerCase().includes(searchValue)
      );


    const matchesArt =
      !artValue || artist.art === artValue;


    const matchesExperience =
      !experienceValue ||
      getExperienceLevel(artist.experience) === experienceValue;


    return (
      matchesSearch &&
      matchesArt &&
      matchesExperience
    );

  });


  currentIndex = 0;

  updateDisplay();

}


/* UPDATE DISPLAY */

function updateDisplay() {

  if (filteredArtists.length > 0) {

    artistCard.style.display = "block";

    document.querySelector(".artist-wrapper").style.display = "flex";

    document.getElementById("prevBtn").style.display = "grid";

    document.getElementById("nextBtn").style.display = "grid";

    noResults.style.display = "none";

    sliderIndicators.style.display = "flex";

    showArtist(0);

  } else {

    artistCard.style.display = "none";

    document.querySelector(".artist-wrapper").style.display = "none";

    sliderIndicators.style.display = "none";

    noResults.style.display = "block";

  }

  resultCount.textContent =
    filteredArtists.length +
    (filteredArtists.length === 1 ? " artist found" : " artists found");

}


/* SEARCH BUTTON */

document.getElementById("searchBtn")
  .addEventListener("click", filterArtists);


/* SEARCH WHILE TYPING */

document.getElementById("searchInput")
  .addEventListener("input", filterArtists);


/* ART FILTER */

document.getElementById("artFilter")
  .addEventListener("change", filterArtists);


/* EXPERIENCE FILTER */

document.getElementById("experienceFilter")
  .addEventListener("change", filterArtists);


/* CLEAR FILTERS */

document.getElementById("clearFilters")
  .addEventListener("click", () => {

    document.getElementById("searchInput").value = "";

    document.getElementById("artFilter").value = "";

    document.getElementById("experienceFilter").value = "";

    filteredArtists = [...artists];

    updateDisplay();

  });


/* RESET BUTTON */

document.getElementById("resetBtn")
  .addEventListener("click", () => {

    document.getElementById("searchInput").value = "";

    document.getElementById("artFilter").value = "";

    document.getElementById("experienceFilter").value = "";

    filteredArtists = [...artists];

    updateDisplay();

  });


/* INFORMATION MODAL */

const infoModal = document.getElementById("infoModal");

document.getElementById("infoBtn")
  .addEventListener("click", () => {

    if (!filteredArtists.length) return;

    const artist = filteredArtists[currentIndex];

    document.getElementById("modalName").textContent =
      artist.name;

    document.getElementById("modalDescription").textContent =
      artist.description;

    document.getElementById("modalArt").textContent =
      artist.art;

    document.getElementById("modalExperience").textContent =
      artist.experience + " Years";

    document.getElementById("modalLocation").textContent =
      artist.location;

    infoModal.classList.add("show");

  });


/* CLOSE MODAL */

document.getElementById("closeModal")
  .addEventListener("click", () => {

    infoModal.classList.remove("show");

  });


/* CLICK OUTSIDE MODAL */

infoModal.addEventListener("click", (event) => {

  if (event.target === infoModal) {

    infoModal.classList.remove("show");

  }

});


/* MOBILE MENU */

document.getElementById("menuToggle")
  .addEventListener("click", () => {

    document.getElementById("nav")
      .classList.toggle("open");

  });


/* CLOSE MENU AFTER CLICK */

document.querySelectorAll(".nav a").forEach(link => {

  link.addEventListener("click", () => {

    document.getElementById("nav")
      .classList.remove("open");

  });

});


/* INITIALIZE */

updateDisplay();
