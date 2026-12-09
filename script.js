/**
 * Bidang Riset dan Inovasi Daerah - Bapperida Kabupaten Buru
 * Renders site content from data/site.js (or data/site.json) and handles interactions.
 */
(() => {
  'use strict';

  // -----------------------------
  // Helpers
  // -----------------------------
  const $ = (id) => document.getElementById(id);
  const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const setText = (id, value) => {
    const el = $(id);
    if (el) el.textContent = value ?? '';
  };

  const setHTML = (id, html) => {
    const el = $(id);
    if (el) el.innerHTML = html;
  };

  const nl2br = (str) => esc(str).replace(/\n/g, '<br>');

  // Icons for "Fokus" cards
  const fokusIcons = {
    teal: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3v18M3 9h18M7 3h10a2 2 0 012 2v14l-7-4-7 4V5a2 2 0 012-2z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    blue: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    green: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 21c-4.5-2.5-7.5-6.5-7.5-11C4.5 6 7.5 3 10 3c1.2 0 1.8.5 2 1 .2-.5.8-1 2-1 2.5 0 5.5 3 5.5 7 0 4.5-3 8.5-7.5 11z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8v6M9 11h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    amber: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 9h.01M15 9h.01M12 9h.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const miniPointIcons = [
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3v18M5 7l7-4 7 4M5 7v5c0 5 7 7 7 7s7-2 7-7V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ];
  const miniPointIconColors = ['mini-icon-teal', 'mini-icon-blue', 'mini-icon-amber'];

  const aboutPointIcons = [
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ];

  // -----------------------------
  // Render content
  // -----------------------------
  function render(data) {
    if (!data) return;

    // Site meta
    if (data.site) {
      if (data.site.title) document.title = data.site.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && data.site.description) metaDesc.setAttribute('content', data.site.description);
    }

    // Brand
    const brand = data.brand || {};
    setText('brandInstansi', brand.instansi || '');
    setText('brandNama', brand.nama || '');
    const brandLogo = $('brandLogo');
    if (brandLogo) {
      if (brand.logo) brandLogo.setAttribute('src', brand.logo);
      if (brand.logoAlt) brandLogo.setAttribute('alt', brand.logoAlt);
    }

    // Nav
    const nav = Array.isArray(data.navigasi) ? data.navigasi : [];
    setHTML('navMenu', nav.map((item) =>
      `<a class="nav-link" href="${esc(item.href || '#')}">${esc(item.label || '')}</a>`
    ).join(''));

    // Hero
    const hero = data.hero || {};
    setText('heroEyebrow', hero.eyebrow || '');
    const titleHTML = `${esc(hero.judulBaris1 || '')}<span class="text-accent">${esc(hero.judulHighlight1 || '')}</span>,<br>${esc(hero.judulBaris2 || '')}<span class="text-accent">${esc(hero.judulHighlight2 || '')}</span>${esc(hero.judulAkhir || '')}`;
    setHTML('heroTitle', titleHTML);
    setText('heroDeskripsi', hero.deskripsi || '');

    const btnPrimary = $('heroBtnPrimary');
    if (btnPrimary) {
      btnPrimary.textContent = hero.tombolUtama || 'Lihat Program';
      btnPrimary.setAttribute('href', hero.tombolUtamaLink || '#program');
    }
    const btnSecondary = $('heroBtnSecondary');
    if (btnSecondary) btnSecondary.setAttribute('href', hero.tombolKeduaLink || '#tentang');
    setText('heroBtnSecondaryText', hero.tombolKedua || 'Tentang Kami');

    const stats = Array.isArray(hero.stats) ? hero.stats : [];
    setHTML('heroStats', stats.map((s, i) => {
      const divider = i < stats.length - 1 ? '<div class="stat-divider" aria-hidden="true"></div>' : '';
      const num = Number(s.angka) || 0;
      return `
        <div class="stat">
          <span class="stat-num" data-target="${esc(num)}">0</span>
          <span class="stat-label">${esc(s.label || '')}</span>
        </div>${divider}`;
    }).join(''));

    // Hero visual card
    setText('heroKartuJudul', hero.kartuJudul || '');
    setText('heroKartuLabel', hero.kartuLabel || '');
    setText('heroKartuBadge', hero.kartuBadge || '');

    const bars = Array.isArray(hero.kartuBars) ? hero.kartuBars : [];
    setHTML('heroBars', bars.map((b) => {
      const active = b.aktif ? ' bar-active' : '';
      const h = esc(b.tinggi || '40%');
      return `
        <div class="bar-wrap">
          <div class="bar${active}" style="--h:${h}"><span>${esc(b.tahun || '')}</span></div>
        </div>`;
    }).join(''));

    const kartuPoin = Array.isArray(hero.kartuPoin) ? hero.kartuPoin : [];
    setHTML('heroKartuPoin', kartuPoin.map((p, i) => `
      <div class="mini-list-item">
        <span class="mini-icon ${miniPointIconColors[i % miniPointIconColors.length]}">
          ${miniPointIcons[i % miniPointIcons.length]}
        </span>
        <div>
          <p class="mini-list-title">${esc(p.judul || '')}</p>
          <p class="mini-list-sub">${esc(p.sub || '')}</p>
        </div>
      </div>`).join(''));

    setText('heroCatatan', hero.catatanMengambang || '');
    setText('heroScrollText', hero.scrollText || 'Gulir');

    // Tentang
    const tentang = data.tentang || {};
    setText('tentangEyebrow', tentang.eyebrow || '');
    setHTML('tentangJudul', nl2br(tentang.judul || ''));
    setText('tentangParagraf1', tentang.paragraf1 || '');
    setText('tentangParagraf2', tentang.paragraf2 || '');
    setText('tentangBadgeAngka', tentang.badgeAngka || '');
    setHTML('tentangBadgeTeks', nl2br(tentang.badgeTeks || ''));
    const tentangPoin = Array.isArray(tentang.poin) ? tentang.poin : [];
    setHTML('tentangPoin', tentangPoin.map((p, i) => `
      <div class="about-point">
        <span class="about-point-icon" aria-hidden="true">${aboutPointIcons[i % aboutPointIcons.length]}</span>
        <div>
          <p class="about-point-title">${esc(p.judul || '')}</p>
          <p class="about-point-desc">${esc(p.deskripsi || '')}</p>
        </div>
      </div>`).join(''));

    // Fokus
    const fokus = data.fokus || {};
    setText('fokusEyebrow', fokus.eyebrow || '');
    setText('fokusJudul', fokus.judul || '');
    setText('fokusDeskripsi', fokus.deskripsi || '');
    const fokusItems = Array.isArray(fokus.items) ? fokus.items : [];
    setHTML('fokusGrid', fokusItems.map((item) => {
      const color = ['teal', 'blue', 'green', 'amber'].includes(item.ikon) ? item.ikon : 'teal';
      const icon = fokusIcons[color] || fokusIcons.teal;
      return `
        <article class="fokus-card">
          <div class="fokus-icon fokus-icon-${color}" aria-hidden="true">${icon}</div>
          <h3 class="fokus-title">${esc(item.judul || '')}</h3>
          <p class="fokus-desc">${esc(item.deskripsi || '')}</p>
        </article>`;
    }).join(''));

    // Program
    const program = data.program || {};
    setText('programEyebrow', program.eyebrow || '');
    setHTML('programJudul', nl2br(program.judul || ''));
    setText('programDeskripsi', program.deskripsi || '');
    const programItems = Array.isArray(program.items) ? program.items : [];
    const tagColorClass = (warna) => {
      if (warna === 'blue') return ' tag-blue';
      if (warna === 'amber') return ' tag-amber';
      return '';
    };
    setHTML('programList', programItems.map((item) => `
      <article class="program-card">
        <div class="program-num">${esc(item.nomor || '')}</div>
        <div class="program-body">
          <span class="program-tag${tagColorClass(item.warnaTag)}">${esc(item.tag || '')}</span>
          <h3 class="program-title">${esc(item.judul || '')}</h3>
          <p class="program-desc">${esc(item.deskripsi || '')}</p>
        </div>
      </article>`).join(''));

    // Kutipan
    const kutipan = data.kutipan || {};
    setText('kutipanTeks', kutipan.teks || '');
    setText('kutipanSumber', kutipan.sumber || '');

    // Kontak
    const kontak = data.kontak || {};
    setText('kontakEyebrow', kontak.eyebrow || '');
    setHTML('kontakJudul', nl2br(kontak.judul || ''));
    setText('kontakDeskripsi', kontak.deskripsi || '');
    setText('kontakAlamatLabel', kontak.alamatLabel || 'Alamat');
    setText('kontakAlamat', kontak.alamat || '');
    setText('kontakAlamatDetail', kontak.alamatDetail || '');
    setText('kontakEmailLabel', kontak.emailLabel || 'Email');
    const emailEl = $('kontakEmail');
    if (emailEl) {
      emailEl.textContent = kontak.email || '';
      emailEl.setAttribute('href', 'mailto:' + (kontak.email || ''));
    }
    setText('kontakTeleponLabel', kontak.teleponLabel || 'Telepon');
    setText('kontakTelepon', kontak.telepon || '');
    setText('formNamaLabel', kontak.formNamaLabel || 'Nama');
    setText('formEmailLabel', kontak.formEmailLabel || 'Email');
    setText('formPesanLabel', kontak.formPesanLabel || 'Pesan');
    const namaInput = $('nama');
    if (namaInput) namaInput.placeholder = kontak.formNamaPlaceholder || '';
    const emailInput = $('email');
    if (emailInput) emailInput.placeholder = kontak.formEmailPlaceholder || '';
    const pesanInput = $('pesan');
    if (pesanInput) pesanInput.placeholder = kontak.formPesanPlaceholder || '';
    setText('formTombol', kontak.formTombol || 'Kirim Pesan');

    // Footer
    const footer = data.footer || {};
    setText('footerNama', footer.nama || '');
    setText('footerTagline', footer.tagline || '');
    setText('footerCopyright', footer.copyright || '');

    // Store email for form handler
    window.__SITE_CONTACT_EMAIL__ = kontak.email || '';
  }
  // -----------------------------
  // Load data then init
  // -----------------------------
  async function loadData() {
    // Prefer JSON (agar edit dari admin/CMS langsung tampil di web yang di-host).
    // Fallback ke data/site.js untuk preview lokal via file://.
    try {
      const res = await fetch('data/site.json', { cache: 'no-store' });
      if (res.ok) return await res.json();
    } catch (err) {
      // ignore, will fallback
    }
    if (window.SITE_DATA) return window.SITE_DATA;
    console.warn('Tidak bisa memuat data situs.');
    return null;
  }

  function initInteractions() {
    const navbar = $('navbar');
    const navToggle = $('navToggle');
    const navMenu = $('navMenu');
    const navLinks = () => Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    const statNums = Array.from(document.querySelectorAll('.stat-num[data-target]'));
    const form = $('kontakForm');
    const formNote = $('formNote');
    const yearEl = $('year');

    // Footer year
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Navbar scroll state
    const onScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile menu
    const closeMenu = () => {
      if (!navToggle || !navMenu) return;
      navToggle.classList.remove('is-open');
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Buka menu');
      document.body.classList.remove('nav-open');
    };

    const openMenu = () => {
      if (!navToggle || !navMenu) return;
      navToggle.classList.add('is-open');
      navMenu.classList.add('is-open');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Tutup menu');
      document.body.classList.add('nav-open');
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('is-open');
        if (isOpen) closeMenu(); else openMenu();
      });

      navMenu.addEventListener('click', (e) => {
        const t = e.target;
        if (t instanceof Element && t.closest('.nav-link')) closeMenu();
      });

      document.addEventListener('click', (e) => {
        const target = e.target;
        if (!(target instanceof Node)) return;
        const isOpen = navMenu.classList.contains('is-open');
        if (!isOpen) return;
        if (navbar && !navbar.contains(target)) closeMenu();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
          closeMenu();
          navToggle.focus();
        }
      });

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (window.innerWidth > 720) closeMenu();
        }, 100);
      });
    }

    // Active nav link on scroll
    const setActiveLink = () => {
      const links = navLinks();
      const sectionIds = links
        .map((a) => a.getAttribute('href'))
        .filter((href) => href && href.startsWith('#'))
        .map((href) => href.slice(1));
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el) => el instanceof HTMLElement);
      if (!sections.length) return;
      const offset = 120;
      let currentId = sections[0].id;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) currentId = section.id;
      });
      links.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === '#' + currentId);
      });
    };
    window.addEventListener('scroll', setActiveLink, { passive: true });
    window.addEventListener('load', setActiveLink);
    setActiveLink();

    // Stat counter animation
    const animateCount = (el) => {
      const target = Number(el.getAttribute('data-target') || '0');
      if (!Number.isFinite(target) || target <= 0) { el.textContent = '0'; return; }
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = String(target);
      };
      requestAnimationFrame(tick);
    };

    const runCounters = () => {
      statNums.forEach((el) => {
        if (el.dataset.counted === 'true') return;
        el.dataset.counted = 'true';
        animateCount(el);
      });
    };

    if (statNums.length > 0) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !('IntersectionObserver' in window)) {
        statNums.forEach((el) => { el.textContent = el.getAttribute('data-target') || '0'; el.dataset.counted = 'true'; });
      } else {
        const statsContainer = document.querySelector('.hero-stats');
        if (statsContainer) {
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) { runCounters(); observer.disconnect(); }
            });
          }, { threshold: 0.35 });
          observer.observe(statsContainer);
        } else {
          runCounters();
        }
      }
    }

    // Contact form (mailto fallback)
    const showNote = (message, type) => {
      if (!formNote) return;
      formNote.textContent = message;
      formNote.classList.remove('is-success', 'is-error');
      if (type) formNote.classList.add(type);
    };

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = $('nama');
        const email = $('email');
        const pesan = $('pesan');
        const namaVal = nama ? nama.value.trim() : '';
        const emailVal = email ? email.value.trim() : '';
        const pesanVal = pesan ? pesan.value.trim() : '';

        if (!namaVal || !emailVal || !pesanVal) {
          showNote('Mohon lengkapi semua kolom sebelum mengirim.', 'is-error');
          return;
        }
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
        if (!emailOk) {
          showNote('Format email tidak valid. Silakan periksa kembali.', 'is-error');
          if (email) email.focus();
          return;
        }

        const dest = window.__SITE_CONTACT_EMAIL__ || 'riset.inovasi@daerah.go.id';
        const subject = encodeURIComponent('Pesan dari Website Riset & Inovasi Daerah');
        const body = encodeURIComponent('Nama: ' + namaVal + '\nEmail: ' + emailVal + '\n\nPesan:\n' + pesanVal);
        const mailto = 'mailto:' + dest + '?subject=' + subject + '&body=' + body;

        showNote('Terima kasih! Aplikasi email Anda akan dibuka untuk mengirim pesan.', 'is-success');
        window.setTimeout(() => { window.location.href = mailto; }, 400);
        form.reset();
      });
    }
  }

  // Boot
  loadData().then((data) => {
    if (data) render(data);
    initInteractions();
  });
})();


