/* ---------- Data: replace with your own team ---------- */
const TEAM = [
  {
    name: "Arjun Raj", role: "parai", experience: 3, photo: "",
    skills: [
      { name: "Drums", color: "#cfcfcf" },
      { name: "Rhythm", color: "#e53935" },
      { name: "Stage", color: "#43a047" },
      { name: "Tuning", color: "#fdd835" },
      { name: "Lead", color: "#1e63d6" }
    ]
  },
  {
    name: "Karthik Selvan", role: "parai", experience: 6, photo: "",
    skills: [
      { name: "Drums", color: "#cfcfcf" },
      { name: "Lead", color: "#1e63d6" },
      { name: "Vocals", color: "#fdd835" }
    ]
  },
  {
    name: "Muthu Velan", role: "nadaswaram", experience: 1, photo: "",
    skills: [
      { name: "Reed", color: "#e53935" },
      { name: "Tuning", color: "#fdd835" }
    ]
  },
  {
    name: "Selvi Ananth", role: "nadaswaram", experience: 4, photo: "",
    skills: [
      { name: "Melody", color: "#43a047" },
      { name: "Stage", color: "#1e63d6" },
      { name: "Lead", color: "#cfcfcf" }
    ]
  },
  {
    name: "Ravi Kumar", role: "thavil", experience: 8, photo: "",
    skills: [
      { name: "Rhythm", color: "#e53935" },
      { name: "Drums", color: "#cfcfcf" },
      { name: "Stage", color: "#43a047" },
      { name: "Tuning", color: "#fdd835" },
      { name: "Lead", color: "#1e63d6" }
    ]
  }
];

const SLOTS = 6; // skill slots shown in the box (3 rows x 2 columns)

const el = {
  frame: document.getElementById("frame"),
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

function matchesExperience(years, range) {
  if (!range) return true;
  if (range === "0-1") return years <= 1;
  if (range === "2-4") return years >= 2 && years <= 4;
  if (range === "5+") return years >= 5;
  return true;
}

function filteredMembers() {
  const q = el.search.value.trim().toLowerCase();
  const role = el.role.value;
  const exp = el.exp.value;
  return TEAM.filter(m =>
    (!role || m.role === role) &&
    matchesExperience(m.experience, exp) &&
    (!q || m.name.toLowerCase().includes(q))
  );
}

function renderChips(skills) {
  el.skills.innerHTML = "";
  for (let i = 0; i < SLOTS; i++) {
    const s = skills[i];
    const chip = document.createElement("div");
    if (s) {
      chip.className = "chip";
      chip.innerHTML = `<span class="txt"></span><span class="dot"></span>`;
      chip.querySelector(".txt").textContent = s.name;
      chip.querySelector(".dot").style.background = s.color;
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

function swapTo(newIndex) {
  el.frame.classList.add("swap");
  setTimeout(() => {
    index = newIndex;
    render();
    el.frame.classList.remove("swap");
  }, 180);
}

function step(dir) {
  const list = filteredMembers();
  if (list.length <= 1) return;
  swapTo((index + dir + list.length) % list.length);
}

/* Arrows */
el.prev.addEventListener("click", () => step(-1));
el.next.addEventListener("click", () => step(1));

/* Keyboard arrows (ignored while typing) */
document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

/* Swipe on the card */
let touchX = null;
el.frame.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
el.frame.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  touchX = null;
});

/* Search and filters reset to the first match */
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

/* "!" shows the results count */
el.flagBtn.addEventListener("click", () => {
  const list = filteredMembers();
  el.nameField.textContent = `Showing ${list.length} of ${TEAM.length} members`;
  setTimeout(render, 1600);
});

render();