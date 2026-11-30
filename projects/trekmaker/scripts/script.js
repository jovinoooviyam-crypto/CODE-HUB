const searchForm = document.getElementById('searchForm');
const destinationInput = document.getElementById('destinationInput');
const difficultyInput = document.getElementById('difficultyInput');
const typeInput = document.getElementById('typeInput');
const cards = [...document.querySelectorAll('.destination-card')];
const emptyState = document.getElementById('emptyState');
const filterButtons = [...document.querySelectorAll('.filter-chip')];

let activeDifficulty = 'all';

function filterTrails() {
  const query = destinationInput.value.trim().toLowerCase();
  const difficulty = difficultyInput.value === 'all' ? activeDifficulty : difficultyInput.value;
  const type = typeInput.value;
  let visible = 0;

  cards.forEach(card => {
    const matchesName = card.dataset.name.toLowerCase().includes(query);
    const matchesDifficulty = difficulty === 'all' || card.dataset.difficulty === difficulty;
    const matchesType = type === 'all' || card.dataset.type === type;
    const show = matchesName && matchesDifficulty && matchesType;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterTrails();
  document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
});

[destinationInput, difficultyInput, typeInput].forEach(input => {
  input.addEventListener('input', filterTrails);
  input.addEventListener('change', filterTrails);
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('selected'));
    button.classList.add('selected');
    activeDifficulty = button.dataset.filter;
    difficultyInput.value = 'all';
    filterTrails();
  });
});

document.querySelectorAll('.save-btn').forEach(button => {
  button.addEventListener('click', () => {
    const saved = button.classList.toggle('saved');
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(saved));
  });
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

document.getElementById('showAll').addEventListener('click', event => {
  event.preventDefault();
  destinationInput.value = '';
  difficultyInput.value = 'all';
  typeInput.value = 'all';
  activeDifficulty = 'all';
  filterButtons.forEach(item => item.classList.toggle('selected', item.dataset.filter === 'all'));
  filterTrails();
});