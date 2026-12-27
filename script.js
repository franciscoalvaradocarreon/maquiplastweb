const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('mobileMenu');
const menuIcon = menuBtn?.querySelector('use');

function setMenu(open, restoreFocus = false) {
  if (!menu || !menuBtn) return;
  menu.hidden = !open;
  menu.dataset.open = open ? 'true' : 'false';
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  if (menuIcon) menuIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
  if (open) menu.querySelector('a')?.focus({ preventScroll: true });
  else if (restoreFocus) menuBtn.focus({ preventScroll: true });
}

menuBtn?.addEventListener('click', () => setMenu(menu.hidden));

menu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) setMenu(false, true);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1024 && !menu.hidden) setMenu(false);
});

/* barra de avance */

const progress = document.getElementById('progress');

function updateProgress() {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progress.style.width = `${(ratio * 100).toFixed(2)}%`;
}

updateProgress();
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);

/* aparición al hacer scroll */

const reducesMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = [...document.querySelectorAll('.reveal')];

if (reducesMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((element) => element.classList.add('is-in'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );
  reveals.forEach((element) => observer.observe(element));
}

/* comparador antes / después */

const compare = document.getElementById('compare');

if (compare) {
  const range = compare.querySelector('.compare__range');
  const setPosition = () => {
    compare.style.setProperty('--p', `${range.value}%`);
  };
  range?.addEventListener('input', setPosition);
  setPosition();
}

/* inclinación suave de tarjetas */

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer && !reducesMotion) {
  document.querySelectorAll('.tilt').forEach((element) => {
    const reset = () => {
      element.style.transform = 'none';
    };
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    });
    element.addEventListener('pointerleave', reset);
    element.addEventListener('blur', reset);
  });
}

/* luz que sigue al puntero en el hero */

const hero = document.querySelector('.hero');

if (hero && finePointer && !reducesMotion) {
  let frame = 0;
  hero.addEventListener('pointermove', (event) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${x.toFixed(1)}%`);
      hero.style.setProperty('--my', `${y.toFixed(1)}%`);
      frame = 0;
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

/* volver arriba, como las burbujas de contacto */

const toTop = document.getElementById('toTop');

toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducesMotion ? 'auto' : 'smooth' });
  document.querySelector('.brand')?.focus({ preventScroll: true });
});

/* mapa de ubicación */

const mapEl = document.getElementById('map');

function initMap() {
  if (!mapEl || !window.L) return;

  const coords = [25.7788, -100.1914];
  const map = L.map(mapEl, {
    center: coords,
    zoom: 16,
    scrollWheelZoom: false,
    zoomControl: false,
  });

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  }).addTo(map);

  const pin = L.divIcon({
    className: 'map-pin',
    html: '<span class="map-pin__dot"></span>',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  const marker = L.marker(coords, { icon: pin, title: 'Maquiplast' })
    .addTo(map)
    .bindPopup(
      '<strong>Maquiplast</strong><br>Mariano Matamoros 714, Centro<br>Apodaca, N.L., C.P. 66600',
    );

  marker.bindTooltip('Maquiplast', {
    permanent: true,
    direction: 'top',
    offset: [0, -12],
    className: 'map-tooltip',
  });

  map.whenReady(() => requestAnimationFrame(() => map.invalidateSize()));
  map.on('click', () => map.scrollWheelZoom.enable());
  map.on('mouseout', () => map.scrollWheelZoom.disable());
}

if (mapEl) {
  if (!window.L) {
    mapEl.innerHTML =
      '<a class="map-fallback" href="https://www.google.com/maps/search/?api=1&query=Mariano+Matamoros+714%2C+Centro%2C+Apodaca%2C+N.L.%2C+66600" target="_blank" rel="noopener">Ver ubicación en Google Maps</a>';
  } else if (reducesMotion || !('IntersectionObserver' in window)) {
    initMap();
  } else {
    const mapObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          initMap();
          mapObserver.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    mapObserver.observe(mapEl);
  }
}
