// NusaStat — router hash dan bootstrap. Rute: #/ (beranda), #/ekonomi,
// #/tenaga-kerja, #/sosial, #/provinsi, #/tentang. Setiap rute dirender oleh
// views.js; mount() menggambar grafik dan mengikat kontrol setelah HTML terpasang.

import {
  renderHome,
  renderEkonomi,
  renderTenagaKerja,
  renderSosial,
  renderProvinsi,
  renderTentang,
} from './views.js';

const ROUTES = {
  '': renderHome,
  'ekonomi': renderEkonomi,
  'tenaga-kerja': renderTenagaKerja,
  'sosial': renderSosial,
  'provinsi': renderProvinsi,
  'tentang': renderTentang,
};

const view = document.getElementById('view');
const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.main-nav');

let currentMount = null;

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const render = ROUTES[hash] || ROUTES[''];
  const { html, mount } = render();
  view.innerHTML = html;
  window.scrollTo(0, 0);
  // Tandai menu aktif.
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const key = a.dataset.nav;
    a.classList.toggle('active', key === (hash === '' ? 'home' : hash));
  });
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  // Gambar grafik setelah tata letak siap (clientWidth sudah terukur).
  requestAnimationFrame(() => {
    mount();
    currentMount = mount;
  });
}

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', route);

// Gambar ulang saat jendela diubah ukurannya (ponsel diputar, dsb.).
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (currentMount) currentMount();
  }, 200);
});

route();
