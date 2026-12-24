/* ---------- Experience levels and their dot colors ---------- */
const LEVELS = {
  beginner:     { label: "Beginner",     color: "#9e9e9e" },
  intermediate: { label: "Intermediate", color: "#43a047" },
  advanced:     { label: "Advanced",     color: "#1e63d6" },
  expert:       { label: "Expert",       color: "#e53935" },
  master:       { label: "Master",       color: "#e8c35f" }
};

/* ---------- Data: replace with your own team ----------
   Each artform has its own experience level, which sets its dot color. */
const TEAM = [
  {
    name: "Arjun Raj", role: "parai", photo: "",
    skills: [
      { name: "Drums",  level: "master" },
      { name: "Rhythm", level: "expert" },
      { name: "Stage",  level: "advanced" },
      { name: "Tuning", level: "intermediate" },
      { name: "Lead",   level: "beginner" }
    ]
  },
  {
    name: "Karthik Selvan", role: "parai", photo: "",
    skills: [
      { name: "Drums",  level: "expert" },
      { name: "Lead",   level: "advanced" },
      { name: "Vocals", level: "beginner" }
    ]
  },
  {
    name: "Muthu Velan", role: "nadaswaram", photo: "",
    skills: [
      { name: "Reed",   level: "beginner" },
      { name: "Tuning", level: "intermediate" }
    ]
  },
  {
    name: "Selvi Ananth", role: "nadaswaram", photo: "",
    skills: [
      { name: "Melody", level: "master" },
      { name: "Stage",  level: "advanced" },
      { name: "Lead",   level: "intermediate" }
    ]
  },
  {
    name: "Ravi Kumar", role: "thavil", photo: "",
    skills: [
      { name: "Rhythm", level: "expert" },
      { name: "Drums",  level: "master" },
      { name: "Stage",  level: "intermediate" },
      { name: "Tuning", level: "advanced" },
      { name: "Lead",   level: "beginner" }
    ]
  }
];

const SLOTS = 6; // skill slots in the box (3 rows x 2 columns)

const el = {
  card: document.querySelector(".card"),
  avatar: document.getElementById("avatar"),
  nameField: document.getElementById("nameField"),
  skills: document.getElementById("skills"),
  prev: document.getElementById("prevBtn"),
  next: document.getElementById("nextBtn"),
  search: document.getElementById("searchInput"),
  role: document.getElementById("roleFilter"),
  exp: document.getElementById("expFilter"),
  menuBtn: document.getElementById("menuBtn"),
  menuPanel: document.getElementById("menuPanel"),
  infoBtn: document.getElementById("infoBtn"),
  tip: document.getElementById("tip"),
  flagBtn: document.getElementById("flagBtn")
};

let index = 0;
let animating = false;

/* A member matches the experience filter if any of their artforms is at that level */
function matchesExperience(member, level) {
  if (!level) return true;
  return member.skills.some(s => s.level === level);
}

/* Search matches the artist name, artform names, or experience level labels */
function matchesSearch(member, q) {
  if (!q) return true;
  if (member.name.toLowerCase().includes(q)) return true;
  return member.skills.some(s =>
    s.name.toLowerCase().includes(q) ||
    s.level.includes(q) ||
    LEVELS[s.level].label.toLowerCase().includes(q)
  );
}

function filteredMembers() {
  const q = el.search.value.trim().toLowerCase();
  const role = el.role.value;
  const exp = el.exp.value;
  return TEAM.filter(m =>
    (!role || m.role === role) &&
    matchesExperience(m, exp) &&
    matchesSearch(m, q)
  );
}

function renderChips(skills) {
  el.skills.innerHTML = "";
  for (let i = 0; i < SLOTS; i++) {
    const s = skills[i];
    const chip = document.createElement("div");
    if (s) {
      const lvl = LEVELS[s.level];
      chip.className = "chip";
      chip.title = `${s.name} - ${lvl.label}`;
      chip.innerHTML = `<span class="txt"></span><span class="dot"></span>`;
      chip.querySelector(".txt").textContent = s.name;
      chip.querySelector(".dot").style.background = lvl.color;
    } else {
      chip.className = "chip empty";
    }
    el.skills.appendChild(chip);
  }
}

function renderAvatar(member) {
  el.avatar.innerHTML = "";
  if (member && member.photo) {
    const img = document.createElement("img");
    img.src = member.photo;
    img.alt = member.name;
    el.avatar.appendChild(img);
  } else {
    el.avatar.textContent = "img";
  }
}

function render() {
  const list = filteredMembers();
  if (index >= list.length) index = 0;
  const member = list[index];

  if (!member) {
    renderAvatar(null);
    el.nameField.textContent = "No members found";
    renderChips([]);
    el.prev.disabled = true;
    el.next.disabled = true;
  } else {
    renderAvatar(member);
    el.nameField.textContent = member.name;
    renderChips(member.skills);
    const single = list.length <= 1;
    el.prev.disabled = single;
    el.next.disabled = single;
  }

  el.flagBtn.title = `Showing ${list.length} of ${TEAM.length} members`;
}

/* Shuffle animation: current card slides out, next card slides in */
function changeTo(newIndex, dir) {
  if (animating) return;
  animating = true;

  const outCls = dir > 0 ? "shuffle-out-left"  : "shuffle-out-right";
  const inCls  = dir > 0 ? "shuffle-in-right"  : "shuffle-in-left";

  el.card.classList.add(outCls);
  setTimeout(() => {
    el.card.classList.remove(outCls);
    index = newIndex;
    render();
    el.card.classList.add(inCls);
    setTimeout(() => {
      el.card.classList.remove(inCls);
      animating = false;
    }, 340);
  }, 220);
}

function step(dir) {
  const list = filteredMembers();
  if (list.length <= 1) return;
  changeTo((index + dir + list.length) % list.length, dir);
}

/* Arrow buttons */
el.prev.addEventListener("click", () => step(-1));
el.next.addEventListener("click", () => step(1));

/* Keyboard arrows (ignored while typing in the search box or selects) */
document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

/* Swipe on the card */
let touchX = null;
el.card.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
el.card.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  touchX = null;
});

/* Search and filters jump back to the first match */
el.search.addEventListener("input", () => { index = 0; render(); });
el.role.addEventListener("change", () => { index = 0; render(); });
el.exp.addEventListener("change", () => { index = 0; render(); });

/* Menu */
el.menuBtn.addEventListener("click", () => {
  const open = el.menuPanel.classList.toggle("open");
  el.menuBtn.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", e => {
  if (!el.menuPanel.contains(e.target) && !el.menuBtn.contains(e.target)) {
    el.menuPanel.classList.remove("open");
    el.menuBtn.setAttribute("aria-expanded", "false");
  }
});

/* Info tip */
el.infoBtn.addEventListener("click", () => {
  const hidden = el.tip.hidden;
  el.tip.hidden = !hidden;
  el.infoBtn.setAttribute("aria-expanded", String(hidden));
});

/* "!" shows the results count, then returns to the artist */
el.flagBtn.addEventListener("click", () => {
  const list = filteredMembers();
  el.nameField.textContent = `Showing ${list.length} of ${TEAM.length} members`;
  setTimeout(render, 1600);
});

render();