// Mobile SPC Dashboard Logic (Mobile + GIF Titles Compatible)

// --- Initialize all images with src on page load ---
document.querySelectorAll('img[data-src]').forEach(img => {
  img.src = img.dataset.src;
});

// --- Helper: refresh GIFs by adding a timestamp to bust cache ---
function refreshGifs(section) {
  const imgs = section.querySelectorAll('img');
  const ts = Date.now();
  imgs.forEach(img => {
    const base = img.dataset.src;
    if (base) {
      img.src = base + '?t=' + ts;
    }
  });
}

// --- Menu Toggle ---
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// --- Section Switching ---
const navButtons = document.querySelectorAll('nav button');
const sections = document.querySelectorAll('.section');

// Keep track of sections that have been refreshed
const loadedSections = new Set();

function showSection(id) {
  sections.forEach(sec => {
    sec.classList.remove('active');
    if (sec.id === id) {
      sec.classList.add('active');
      if (!loadedSections.has(id)) {
        refreshGifs(sec); // refresh GIFs with timestamp
        loadedSections.add(id);
      }
    }
  });
  nav.classList.remove('open'); // close menu after selection
}

// Attach click listeners to menu buttons
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    showSection(target);
  });
});

// --- Initial Load ---
if (sections.length > 0) {
  const firstSection = sections[0];
  firstSection.classList.add('active');
  refreshGifs(firstSection);
  loadedSections.add(firstSection.id);
}

// --- Close menu if user clicks outside ---
window.addEventListener('click', e => {
  if (!nav.contains(e.target) && e.target !== menuBtn) {
    nav.classList.remove('open');
  }
});
