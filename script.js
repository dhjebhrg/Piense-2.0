/* =========================================
   πensa — Script principal
   ========================================= */

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const bars = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  bars[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  bars[1].style.opacity   = isOpen ? '0' : '1';
  bars[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

// Cierra el menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- BUSCADOR ----
function handleSearch() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!query) return;
  performSearch(query);
}

function quickSearch(term) {
  document.getElementById('searchInput').value = term;
  performSearch(term.toLowerCase());
  document.getElementById('recursos').scrollIntoView({ behavior: 'smooth' });
}

function performSearch(query) {
  const cards = document.querySelectorAll('.recurso-card');
  let found = 0;

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    const match = text.includes(query);
    card.classList.toggle('hidden', !match);
    if (match) found++;
  });

  // Resetear filtros activos
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));

  // Mostrar toast
  showToast(found > 0
    ? `✓ ${found} resultado(s) encontrado(s) para "${query}"`
    : `No se encontraron resultados para "${query}"`
  );

  // Scroll a resultados si hay
  if (found > 0) {
    document.getElementById('recursos').scrollIntoView({ behavior: 'smooth' });
  }
}

// Enter en buscador
document.getElementById('searchInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

// ---- FILTROS DE RECURSOS ----
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Limpiar búsqueda
    document.getElementById('searchInput').value = '';

    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards  = document.querySelectorAll('.recurso-card');

    cards.forEach(card => {
      if (filter === 'all') {
        card.classList.remove('hidden');
      } else {
        card.classList.toggle('hidden', card.dataset.type !== filter);
      }
    });
  });
});

// ---- MODAL DE VIDEO ----
function openVideo(videoId, title) {
  const modal = document.getElementById('videoModal');
  const frame = document.getElementById('videoFrame');
  const titleEl = document.getElementById('modalTitle');

  frame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  titleEl.textContent = title || 'Video educativo';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVideo() {
  const modal = document.getElementById('videoModal');
  const frame = document.getElementById('videoFrame');
  modal.classList.remove('open');
  frame.src = '';
  document.body.style.overflow = '';
}

// Cerrar modal con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeVideo();
});

// ---- TOAST NOTIFICATIONS ----
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ---- SIMULAR DESCARGA ----
function simulateDownload(btn) {
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Descargando...';
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i> ¡Listo!';
    showToast('✓ Recurso descargado correctamente');

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.pointerEvents = '';
    }, 2000);
  }, 1500);
}

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll(
  '.unit-card, .recurso-card, .valor-item, .acard, .section-header'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Añade un pequeño delay escalonado
      const delay = [...revealEls].indexOf(entry.target) % 4 * 80;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ---- DUPLICAR STRIP PARA LOOP CONTINUO ----
const strip = document.querySelector('.strip-inner');
if (strip) {
  strip.innerHTML += strip.innerHTML; // duplica para loop suave
}

// ---- COUNTER ANIMATION en estadísticas del hero ----
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step  = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 40);
}

// Observa la sección de stats del hero
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      const stats = document.querySelectorAll('.stat strong');
      const data  = [
        { target: 120, suffix: '+' },
        { target: 8,   suffix: '' },
        { target: 100, suffix: '%' }
      ];
      stats.forEach((el, i) => {
        if (data[i]) animateCounter(el, data[i].target, data[i].suffix);
      });
      statsObserver.unobserve(entry.target);
    }
  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);
}

// ---- SMOOTH SCROLL para anclas internas ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
