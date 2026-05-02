// ╔══════════════════════════════════════════════════════════════════════╗
// ║  BARBILLA — script.js                                              ║
// ║  Logika: loading screen, navigasi multi-halaman, rendering konten  ║
// ╚══════════════════════════════════════════════════════════════════════╝


// ─── SVG ICONS ──────────────────────────────────────────────
const ICONS = {
  cart: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>`,
  check: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>`,
  arrow: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>`,
  clock: `<svg class="footer-info-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  email: `<svg class="footer-info-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
  whatsappSmall: `<svg class="footer-info-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
  whatsappBig: `<svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
  instagram: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  facebook: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  tiktok: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,
  daun: `<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21c-4-2-8-5.5-8-10a4 4 0 018 0 4 4 0 018 0c0 4.5-4 8-8 10z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18"/></svg>`,
  paket: `<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
  orang: `<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/></svg>`,
};


// ═══════════════════════════════════════════════════════════════
// CURRENT STATE
// ═══════════════════════════════════════════════════════════════
let currentPage = 'home';


// ═══════════════════════════════════════════════════════════════
// 1. LOADING SCREEN
// ═══════════════════════════════════════════════════════════════
function initLoadingScreen() {
  const screen = document.getElementById('LOADING-SCREEN');
  if (!screen) return;

  // Set texts
  const mainText = screen.querySelector('.loading-text');
  const subText = screen.querySelector('.loading-subtext');
  if (mainText) mainText.textContent = LOADING_SCREEN.teksUtama;
  if (subText) subText.textContent = LOADING_SCREEN.teksSub;

  // Set logo
  const logo = screen.querySelector('.loading-logo');
  if (logo) logo.src = BRAND.logo;

  // Animate progress bar
  const bar = screen.querySelector('.loading-progress-bar');
  const duration = LOADING_SCREEN.durasi;
  let start = null;

  function animateProgress(timestamp) {
    if (!start) start = timestamp;
    const elapsed = timestamp - start;
    const progress = Math.min((elapsed / duration) * 100, 100);
    if (bar) bar.style.width = progress + '%';

    if (elapsed < duration) {
      requestAnimationFrame(animateProgress);
    } else {
      // Hide loading screen
      screen.classList.add('hide');
      document.body.classList.remove('loading');
    }
  }

  document.body.classList.add('loading');
  requestAnimationFrame(animateProgress);
}


// ═══════════════════════════════════════════════════════════════
// 2. NAVIGATION
// ═══════════════════════════════════════════════════════════════
function navigateTo(pageId) {
  currentPage = pageId;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('PAGE-' + pageId.toUpperCase());
  if (target) {
    target.classList.add('active');
  }

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Render page-specific content
  if (pageId === 'katalog')    renderKatalogPage();
  if (pageId === 'paket')      renderPaketPage();
  if (pageId === 'galeri')     renderGaleriPage();
  if (pageId === 'kemitraan')  renderKemitraanPage();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile nav
  closeMobileNav();

  // Re-init scroll reveal for new page (slight delay for rendering)
  setTimeout(() => initScrollReveal(), 150);
}

function renderNavigasi() {
  // Logo
  document.querySelectorAll('.js-logo-img').forEach(el => el.src = BRAND.logo);
  document.querySelectorAll('.js-logo-text').forEach(el => el.textContent = BRAND.nama);

  // Desktop nav
  const desktopNav = document.getElementById('DESKTOP-NAV-LINKS');
  if (desktopNav) {
    desktopNav.innerHTML = MENU_NAVIGASI.map(item =>
      `<span class="nav-link ${item.page === 'home' ? 'active' : ''}" data-page="${item.page}" onclick="navigateTo('${item.page}')">${item.label}</span>`
    ).join('');
  }

  // Mobile nav
  const mobileNav = document.getElementById('MOBILE-NAV-LINKS');
  if (mobileNav) {
    mobileNav.innerHTML = MENU_NAVIGASI.map(item =>
      `<span class="mobile-link ${item.page === 'home' ? 'active' : ''}" data-page="${item.page}" onclick="navigateTo('${item.page}')">${item.label}</span>`
    ).join('');
  }
}


// ═══════════════════════════════════════════════════════════════
// 3. HOME — SEJARAH BARBILLA
// ═══════════════════════════════════════════════════════════════
function renderSejarah() {
  const el = (id) => document.getElementById(id);

  const label = el('SEJARAH-LABEL');
  if (label) label.textContent = SEJARAH.label;

  const title = el('SEJARAH-TITLE');
  if (title) title.innerHTML = `Awal Mula <span class="accent">${BRAND.nama}</span>`;

  const body = el('SEJARAH-BODY');
  if (body) {
    body.innerHTML = SEJARAH.paragraf.map(p =>
      `<p class="sejarah-paragraph">${p}</p>`
    ).join('');
  }

  const img = el('SEJARAH-IMAGE');
  if (img) { img.src = SEJARAH.gambar; img.alt = SEJARAH.gambarAlt; }

  const cta = el('SEJARAH-CTA');
  if (cta) {
    cta.textContent = SEJARAH.tombolTeks;
    cta.onclick = () => navigateTo(SEJARAH.tombolLink);
  }

  const badgeTitle = el('SEJARAH-BADGE-TITLE');
  const badgeSub = el('SEJARAH-BADGE-SUB');
  if (badgeTitle) badgeTitle.textContent = '';
  if (badgeSub) badgeSub.textContent = '';
}


// ═══════════════════════════════════════════════════════════════
// 4. KENAPA KAMI
// ═══════════════════════════════════════════════════════════════
function renderKenapaKami() {
  const el = (id) => document.getElementById(id);

  const label = el('KENAPA-LABEL');
  if (label) label.textContent = KENAPA_KAMI.label;

  const title = el('KENAPA-TITLE');
  if (title) title.innerHTML = `${KENAPA_KAMI.judulDepan} <span class="accent">${KENAPA_KAMI.judulAksen}</span>`;

  const desc = el('KENAPA-DESC');
  if (desc) desc.textContent = KENAPA_KAMI.deskripsi;

  const grid = el('KENAPA-GRID');
  if (grid) {
    grid.innerHTML = KENAPA_KAMI.items.map(item => `
      <div class="kenapa-card reveal-hidden">
        <div class="kenapa-icon-wrap ikon-${item.ikon}">${ICONS[item.ikon] || ''}</div>
        <h3 class="kenapa-card-title">${item.judul}</h3>
        <p class="kenapa-card-desc">${item.deskripsi}</p>
      </div>
    `).join('');
  }
}


// ═══════════════════════════════════════════════════════════════
// 4.5 TESTIMONI PELANGGAN (MARQUEE FOTO)
// ═══════════════════════════════════════════════════════════════
function renderTestimoni() {
  const el = (id) => document.getElementById(id);

  const label = el('TESTIMONI-LABEL');
  if (label) label.textContent = TESTIMONI.label;

  const title = el('TESTIMONI-TITLE');
  if (title) title.innerHTML = `${TESTIMONI.judul} <span class="accent">${TESTIMONI.judulAksen}</span>`;

  const desc = el('TESTIMONI-DESC');
  if (desc) desc.textContent = TESTIMONI.deskripsi;

  // Helper: build marquee items HTML (duplicated for seamless loop)
  function buildMarqueeHTML(items) {
    const single = items.map(item =>
      `<div class="marquee-item"><img src="${item.gambar}" alt="${item.alt}" loading="lazy"/></div>`
    ).join('');
    // Duplicate the set so the loop is seamless
    return single + single;
  }

  const row1 = el('TESTIMONI-ROW1');
  if (row1) row1.innerHTML = buildMarqueeHTML(TESTIMONI.baris1);

  const row2 = el('TESTIMONI-ROW2');
  if (row2) row2.innerHTML = buildMarqueeHTML(TESTIMONI.baris2);
}


// ═══════════════════════════════════════════════════════════════
// 5. KATALOG JAJANAN PAGE
// ═══════════════════════════════════════════════════════════════
function renderKatalogPage() {
  const page = document.getElementById('PAGE-KATALOG');
  if (!page || page.dataset.rendered === 'true') return;

  const banner = page.querySelector('.page-banner-img');
  const bannerTitle = page.querySelector('.page-banner-title');
  const bannerSub = page.querySelector('.page-banner-sub');

  if (banner) { banner.src = KATALOG.headerGambar; banner.alt = KATALOG.headerGambarAlt; }
  if (bannerTitle) bannerTitle.textContent = KATALOG.headerJudul;
  if (bannerSub) bannerSub.textContent = KATALOG.headerSub;

  const grid = page.querySelector('.product-grid');
  if (grid) {
    grid.innerHTML = KATALOG.produk.map(p => {
      const badge = p.badge ? `<span class="product-badge badge-${p.badgeWarna}">${p.badge}</span>` : '';
      return `
        <div class="product-card reveal-hidden">
          <div class="product-img-wrap">
            <img src="${p.gambar}" alt="${p.nama}" class="product-img" loading="lazy"/>
            ${badge}
          </div>
          <div class="product-info">
            <h3 class="product-name">${p.nama}</h3>
            <p class="product-desc">${p.deskripsi}</p>
            <div class="product-bottom">
              <span class="product-price">${p.harga}</span>
              <a href="https://wa.me/${WHATSAPP.nomor}?text=${encodeURIComponent('Halo Barbilla, saya ingin pesan ' + p.nama + ' (' + p.harga + ')')}" target="_blank" rel="noopener noreferrer" class="btn-beli">Beli Sekarang</a>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  page.dataset.rendered = 'true';
}


// ═══════════════════════════════════════════════════════════════
// 6. PAKET OLEH-OLEH PAGE
// ═══════════════════════════════════════════════════════════════
function renderPaketPage() {
  const page = document.getElementById('PAGE-PAKET');
  if (!page || page.dataset.rendered === 'true') return;

  const banner = page.querySelector('.page-banner-img');
  const bannerTitle = page.querySelector('.page-banner-title');
  const bannerSub = page.querySelector('.page-banner-sub');

  if (banner) { banner.src = PAKET_OLEHOLEH.headerGambar; banner.alt = PAKET_OLEHOLEH.headerGambarAlt; }
  if (bannerTitle) bannerTitle.textContent = PAKET_OLEHOLEH.headerJudul;
  if (bannerSub) bannerSub.textContent = PAKET_OLEHOLEH.headerSub;

  const grid = page.querySelector('.hampers-grid');
  if (grid) {
    grid.innerHTML = PAKET_OLEHOLEH.paket.map(p => {
      const badge = p.badge ? `<span class="product-badge badge-${p.badgeWarna}">${p.badge}</span>` : '';
      const isiTags = p.isi.map(item => `<span class="hampers-isi-tag">${item}</span>`).join('');
      return `
        <div class="product-card hampers-card reveal-hidden">
          <div class="product-img-wrap">
            <img src="${p.gambar}" alt="${p.nama}" class="product-img" loading="lazy"/>
            ${badge}
          </div>
          <div class="product-info">
            <h3 class="product-name">${p.nama}</h3>
            <p class="product-desc">${p.deskripsi}</p>
            <div class="hampers-isi-label">Isi Paket:</div>
            <div class="hampers-isi-list">${isiTags}</div>
            <div class="product-bottom" style="margin-top:1rem;">
              <span class="product-price">${p.harga}</span>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  page.dataset.rendered = 'true';
}


// ═══════════════════════════════════════════════════════════════
// 6.4 GALERI BARBILLA
// ═══════════════════════════════════════════════════════════════
function renderGaleriPage() {
  const page = document.getElementById('PAGE-GALERI');
  if (!page || page.dataset.rendered) return;

  const el = (id) => document.getElementById(id);

  // Banner
  const title = el('GALERI-TITLE');
  if (title) title.innerHTML = `${GALERI.judul} <span style="color:var(--turmeric-light)">${GALERI.judulAksen}</span>`;

  const desc = el('GALERI-DESC');
  if (desc) desc.textContent = GALERI.deskripsi;

  // Render grid
  renderGaleriGrid('semua');

  page.dataset.rendered = 'true';
}

function renderGaleriGrid(filter) {
  const grid = document.getElementById('GALERI-GRID');
  if (!grid) return;

  const items = GALERI.media.filter(m => filter === 'semua' || m.tipe === filter);

  grid.innerHTML = items.map((m, i) => {
    const safeSrc = m.src.replace(/'/g, "\\'");
    const safeCap = m.caption.replace(/'/g, "\\'");
    if (m.tipe === 'foto') {
      return `<div class="galeri-item reveal-hidden" onclick="openLightbox('foto','${safeSrc}','${safeCap}')" style="animation-delay:${i * 50}ms">
        <img src="${m.src}" alt="${m.caption}" loading="lazy"/>
        <div class="galeri-item-overlay">
          <span class="galeri-item-caption">${m.caption}</span>
        </div>
      </div>`;
    } else {
      return `<div class="galeri-item galeri-item-video reveal-hidden" onclick="openLightbox('video','${safeSrc}','${safeCap}')" style="animation-delay:${i * 50}ms">
        <video src="${m.src}" muted preload="metadata" class="galeri-thumb-video"></video>
        <div class="galeri-video-badge">▶</div>
        <div class="galeri-item-overlay">
          <span class="galeri-item-caption">${m.caption}</span>
        </div>
      </div>`;
    }
  }).join('');

  // Re-trigger reveal animations
  initScrollReveal();
}

function filterGaleri(filter) {
  // Update active tab
  document.querySelectorAll('.galeri-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.filter === filter);
  });
  renderGaleriGrid(filter);
}

function openLightbox(tipe, src, caption) {
  const lb = document.getElementById('GALERI-LIGHTBOX');
  const img = document.getElementById('LIGHTBOX-IMG');
  const video = document.getElementById('LIGHTBOX-VIDEO');
  const cap = document.getElementById('LIGHTBOX-CAPTION');

  if (tipe === 'foto') {
    img.src = src;
    img.style.display = 'block';
    video.style.display = 'none';
    video.pause();
    video.src = '';
  } else {
    video.src = src;
    video.style.display = 'block';
    video.play();
    img.style.display = 'none';
    img.src = '';
  }

  cap.textContent = caption;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('GALERI-LIGHTBOX');
  const video = document.getElementById('LIGHTBOX-VIDEO');
  lb.classList.remove('open');
  video.pause();
  video.src = '';
  document.body.style.overflow = '';
}


// ═══════════════════════════════════════════════════════════════
// 6.5 KEMITRAAN PAGE — REDESIGNED
// ═══════════════════════════════════════════════════════════════
function renderKemitraanPage() {
  const page = document.getElementById('PAGE-KEMITRAAN');
  if (!page || page.dataset.rendered) return;

  const el = (id) => document.getElementById(id);

  // Banner
  const title = el('KEMITRAAN-TITLE');
  if (title) title.innerHTML = `${KEMITRAAN.judul} <span style="color:var(--turmeric-light)">${KEMITRAAN.judulAksen}</span>`;

  const desc = el('KEMITRAAN-DESC');
  if (desc) desc.textContent = KEMITRAAN.deskripsi;

  // Warna per kategori
  const warnaMap = {
    terracotta: { bg: 'var(--terracotta-10)', border: 'var(--terracotta-30)', icon: 'var(--terracotta)', badge: 'var(--terracotta)', badgeBg: 'var(--terracotta-10)' },
    turmeric: { bg: 'var(--turmeric-10)', border: 'var(--turmeric-20)', icon: 'var(--turmeric)', badge: '#b07a00', badgeBg: 'var(--turmeric-10)' },
    banana: { bg: 'var(--banana-10)', border: 'var(--banana-15)', icon: 'var(--banana)', badge: 'var(--banana)', badgeBg: 'var(--banana-10)' },
    wood: { bg: 'rgba(107,66,38,0.06)', border: 'rgba(107,66,38,0.2)', icon: 'var(--wood)', badge: 'var(--wood)', badgeBg: 'rgba(107,66,38,0.08)' },
  };

  // Statistik Bar
  const grid = el('KEMITRAAN-GRID');
  if (grid) {
    const statsHtml = `
      <div class="km-stats-row reveal-hidden">
        ${KEMITRAAN.statistik.map(s => `
          <div class="km-stat-card">
            <span class="km-stat-angka">${s.angka}</span>
            <span class="km-stat-label">${s.label}</span>
          </div>
        `).join('')}
      </div>`;

    const kategoriHtml = KEMITRAAN.kategori.map((kat, i) => {
      const w = warnaMap[kat.warna] || warnaMap.terracotta;
      const items = kat.daftar.map(m => `
        <div class="km-item">
          <span class="km-item-dot" style="background:${w.icon}"></span>
          <span class="km-item-nama">${m.nama}</span>
          <span class="km-item-kota" style="color:${w.badge};background:${w.badgeBg}">${m.kota}</span>
        </div>`).join('');

      return `
        <div class="km-card reveal-hidden" style="--km-bg:${w.bg};--km-border:${w.border};--km-icon:${w.icon}" data-delay="${i * 80}">
          <div class="km-card-top">
            <div class="km-icon-wrap">
              <span class="km-icon-emoji">${kat.ikon}</span>
            </div>
            <div class="km-card-meta">
              <h3 class="km-card-title">${kat.nama}</h3>
              <p class="km-card-sub">${kat.deskripsi}</p>
            </div>
            <span class="km-count-badge" style="background:${w.badgeBg};color:${w.badge}">${kat.daftar.length} mitra</span>
          </div>
          <div class="km-divider"></div>
          <div class="km-list">${items}</div>
        </div>`;
    }).join('');

    grid.innerHTML = statsHtml + `<div class="km-kategori-grid">${kategoriHtml}</div>`;
  }

  // CTA Box
  const cta = el('KEMITRAAN-CTA');
  if (cta) {
    const waLink = `https://wa.me/${WHATSAPP.nomor}?text=${encodeURIComponent('Halo Barbilla, saya tertarik untuk menjadi mitra distribusi. Mohon info lebih lanjut.')}`;
    cta.innerHTML = `
      <div class="km-cta-inner">
        <div class="km-cta-deco km-cta-deco-1"></div>
        <div class="km-cta-deco km-cta-deco-2"></div>
        <div class="km-cta-content">
          <span class="km-cta-label">Bergabung Bersama Kami</span>
          <h2 class="km-cta-title">${KEMITRAAN.ctaTeks}</h2>
          <p class="km-cta-desc">${KEMITRAAN.ctaDesc}</p>
          <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="km-cta-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            ${KEMITRAAN.ctaButton}
          </a>
        </div>
      </div>`;
  }

  page.dataset.rendered = 'true';
}


// ═══════════════════════════════════════════════════════════════
// 7. FOOTER
// ═══════════════════════════════════════════════════════════════
function renderFooter() {
  const el = (id) => document.getElementById(id);

  // Quick links (use MENU_NAVIGASI)
  const links = el('FOOTER-LINKS');
  if (links) {
    links.innerHTML = MENU_NAVIGASI.map(item => {
      const label = item.label.charAt(0) + item.label.slice(1).toLowerCase();
      return `<span class="footer-link" onclick="navigateTo('${item.page}')" style="cursor:pointer">${label}</span>`;
    }).join('');
  }

  // Jam operasional
  const jam = el('FOOTER-JAM');
  if (jam) {
    jam.innerHTML = FOOTER.jamOperasional.map(item =>
      `<div class="footer-info-item">${ICONS.clock}<span>${item.hari}: ${item.tutup ? `<span class="tutup-text">${item.jam}</span>` : item.jam}</span></div>`
    ).join('');
  }

  // Kontak
  const kontak = el('FOOTER-KONTAK');
  if (kontak) {
    let html = '';
    if (FOOTER.email) {
      html += `<div class="footer-info-item">${ICONS.email}<span>${FOOTER.email}</span></div>`;
    }
    html += `<div class="footer-info-item">${ICONS.whatsappSmall}<span>${FOOTER.telepon}</span></div>`;
    kontak.innerHTML = html;
  }

  // Social
  const social = el('FOOTER-SOCIAL');
  if (social) {
    const s = FOOTER.sosialMedia;
    let html = '';
    if (s.instagram) html += `<a href="${s.instagram}" class="social-link" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>`;
    if (s.facebook) html += `<a href="${s.facebook}" class="social-link" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>`;
    if (s.tiktok) html += `<a href="${s.tiktok}" class="social-link" target="_blank" rel="noopener" aria-label="TikTok">${ICONS.tiktok}</a>`;
    social.innerHTML = html;
  }

  // Brand
  const brandText = el('FOOTER-BRAND-TEXT');
  if (brandText) brandText.textContent = BRAND.tagline;

  const copy = el('FOOTER-COPYRIGHT');
  if (copy) copy.textContent = `© ${BRAND.tahunCopyright} ${BRAND.nama}. Semua hak dilindungi undang-undang.`;
}


// ═══════════════════════════════════════════════════════════════
// 8. WHATSAPP
// ═══════════════════════════════════════════════════════════════
function renderWhatsApp() {
  const waBtn = document.getElementById('WA-FLOAT');
  if (waBtn) {
    const pesan = encodeURIComponent(WHATSAPP.pesan);
    waBtn.href = `https://wa.me/${WHATSAPP.nomor}?text=${pesan}`;
    waBtn.innerHTML = `<span class="wa-tooltip">${WHATSAPP.tooltip}</span>${ICONS.whatsappBig}`;
  }
}


// ═══════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════
function openMobileNav() {
  const panel = document.getElementById('MOBILE-NAV-PANEL');
  if (panel) { panel.classList.add('open'); document.body.classList.add('nav-open'); }
}
function closeMobileNav() {
  const panel = document.getElementById('MOBILE-NAV-PANEL');
  if (panel) { panel.classList.remove('open'); document.body.classList.remove('nav-open'); }
}

function initHeaderScroll() {
  const header = document.getElementById('SITE-HEADER');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-hidden');
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: '0px 0px 50px 0px' });

  document.querySelectorAll('.reveal-hidden').forEach(el => observer.observe(el));
}


// ═══════════════════════════════════════════════════════════════
// INITIALIZE
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // 1. Start loading animation
  initLoadingScreen();

  // 2. Render all sections
  renderNavigasi();
  renderSejarah();
  renderKenapaKami();
  renderTestimoni();
  renderFooter();
  renderWhatsApp();

  // 3. Show HOME page by default
  navigateTo('home');

  // 4. Init interactions
  initHeaderScroll();
  requestAnimationFrame(() => initScrollReveal());
});
