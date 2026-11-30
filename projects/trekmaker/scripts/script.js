const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Save / unsave the featured trek.
const saveButton = document.getElementById('saveFeature');
saveButton.addEventListener('click', () => {
  const saved = saveButton.classList.toggle('saved');
  saveButton.textContent = saved ? '♥' : '♡';
  saveButton.setAttribute('aria-pressed', String(saved));
});

// Demo carousel dots: clicking a dot changes the featured destination content.
const destinations = [
  { title: 'Emerald Lake Trek', location: '⌖ Banff National Park, Canada', description: 'Hike through alpine forests to reach the stunning emerald waters.', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=85' },
  { title: 'Alpine Ridge Trail', location: '⌖ Swiss Alps, Switzerland', description: 'Follow a high mountain path through dramatic peaks and open valleys.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85' },
  { title: 'Forest Lake Route', location: '⌖ British Columbia, Canada', description: 'A peaceful woodland walk ending at a quiet mountain lake.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85' },
  { title: 'Sunrise Summit', location: '⌖ Himalayas, Nepal', description: 'Catch first light from a spectacular high-altitude viewpoint.', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=85' }
];

const dots = [...document.querySelectorAll('.dot')];
const featureImage = document.querySelector('.feature-image');
const featureTitle = document.querySelector('.feature-content h2');
const featureLocation = document.querySelector('.location');
const featureDescription = document.querySelector('.feature-content p');

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    dots.forEach(item => item.classList.remove('active'));
    dot.classList.add('active');
    const destination = destinations[index];
    featureTitle.textContent = destination.title;
    featureLocation.textContent = destination.location;
    featureDescription.textContent = destination.description;
    featureImage.style.backgroundImage = `url("${destination.image}")`;
    saveButton.classList.remove('saved');
    saveButton.textContent = '♡';
    saveButton.setAttribute('aria-pressed', 'false');
  });
});