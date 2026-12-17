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

  const safeUrl = (url) => {
    const s = String(url || '').trim();
    if (!s) return '';
    if (s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/') || s.startsWith('assets/') || s.startsWith('data/') || s.startsWith('mailto:') || s.startsWith('#')) return s;
    return '';
  };

  const fileLabel = (url) => {
    const s = safeUrl(url);
    if (!s) return '';
    const clean = s.split('?')[0].split('#')[0];
    const ext = (clean.split('.').pop() || '').toLowerCase();
    if (['pdf','jpg','jpeg','png','doc','docx','xls','xlsx','ppt','pptx'].includes(ext)) return ext.toUpperCase();
    return 'FILE';
  };

  const fileIcon = (url) => {
    const ext = fileLabel(url).toLowerCase();
    if (ext === 'pdf') return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h7l5 5v13H7V3z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="1.6"/><path d="M9 14h1.5a1.5 1.5 0 000-3H9v5m4-5h3m-3 2.5h2.5M16 11v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    if (['jpg','jpeg','png'].includes(ext)) return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="9.5" r="1.2" fill="currentColor"/><path d="M21 16l-5.2-5.2L7 19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h7l5 5v13H7V3z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="1.6"/></svg>';
  };

  const formatDate = (str) => {
    const s = String(str || '').trim();
    if (!s) return '';
    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return s;
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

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
    const headerBannerWrap = $('headerBannerWrap');
    const headerBanner = $('headerBanner');
    if (headerBannerWrap && headerBanner) {
      const banner = safeUrl(brand.headerImage);
      if (banner) {
        headerBanner.onerror = () => { headerBannerWrap.hidden = true; document.body.classList.remove('has-header-banner'); };
        headerBanner.src = banner;
        headerBanner.alt = brand.headerImageAlt || brand.nama || 'Gambar header';
        headerBannerWrap.hidden = false;
        document.body.classList.add('has-header-banner');
      } else {
        headerBanner.onerror = null;
        headerBanner.removeAttribute('src');
        headerBannerWrap.hidden = true;
        document.body.classList.remove('has-header-banner');
      }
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
      const nilai = esc(b.nilai ?? b.tahun ?? '');
      const tahun = esc(b.tahun || '');
      const statusRaw = (b.status || '').toString().trim();
      const status = (statusRaw === 'Inovatif' || statusRaw === 'Tidak Inovatif') ? statusRaw : '';
      const statusClass = status === 'Inovatif' ? ' bar-status-inovatif' : (status === 'Tidak Inovatif' ? ' bar-status-tidak' : '');
      const statusHTML = status ? `<span class="bar-status${statusClass}">${esc(status)}</span>` : '';
      return `
        <div class="bar-wrap">
          <div class="bar-col">
            <div class="bar-meta">
              ${statusHTML}
              <span class="bar-value">${nilai}</span>
            </div>
            <div class="bar-area">
              <div class="bar${active}" style="--h:${h}"></div>
            </div>
            <span class="bar-year">${tahun}</span>
          </div>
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

    // Tampilan (background halaman)
    const tampilan = data.tampilan || {};
    const allowedThemes = ['digital-grid', 'clean', 'soft-blue', 'mesh-teal', 'warm-sand', 'custom-image'];
    const theme = allowedThemes.includes(tampilan.backgroundStyle) ? tampilan.backgroundStyle : 'digital-grid';
    document.body.classList.remove('theme-digital-grid', 'theme-clean', 'theme-soft-blue', 'theme-mesh-teal', 'theme-warm-sand', 'theme-custom-image');
    document.body.classList.add('theme-' + theme);
    const bgImg = safeUrl(tampilan.backgroundImage);
    if (theme === 'custom-image' && bgImg) {
      document.body.style.setProperty('--page-bg-image', `url("${bgImg}")`);
      document.body.classList.add('has-custom-page-bg');
    } else {
      document.body.style.removeProperty('--page-bg-image');
      document.body.classList.remove('has-custom-page-bg');
    }

    // Berita Umum
    const beritaUmum = data.beritaUmum || {};
    setText('beritaUmumEyebrow', beritaUmum.eyebrow || 'Informasi Terkini');
    setText('beritaUmumJudul', beritaUmum.judul || 'Berita Umum');
    setText('beritaUmumDeskripsi', beritaUmum.deskripsi || '');
    const beritaUmumItems = Array.isArray(beritaUmum.items) ? beritaUmum.items : [];
    setHTML('beritaUmumList', beritaUmumItems.map((b) => {
      const img = safeUrl(b.gambar);
      const cover = img
        ? `<div class="berita-cover"><img src="${esc(img)}" alt="${esc(b.judul || 'Gambar berita')}" loading="lazy"></div>`
        : `<div class="berita-cover berita-cover-fallback" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 5h16v14H4V5z" stroke="currentColor" stroke-width="1.6"/><path d="M8 10h8M8 14h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>`;
      return `
        <article class="berita-card">
          ${cover}
          <div class="berita-body">
            <p class="berita-date">${esc(formatDate(b.tanggal))}</p>
            <h4 class="berita-title">${esc(b.judul || '')}</h4>
            <p class="berita-excerpt">${esc(b.ringkasan || '')}</p>
            ${b.isi ? `<details class="berita-detail"><summary>Baca selengkapnya</summary><div class="berita-content">${nl2br(b.isi)}</div></details>` : ''}
          </div>
        </article>`;
    }).join('') || '<p class="empty-note">Belum ada berita umum. Silakan tambahkan melalui panel admin.</p>');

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

    // Personil
    setText('personilJudul', tentang.personilJudul || 'Personil Bidang Riset dan Inovasi Daerah');
    const personil = Array.isArray(tentang.personil) ? tentang.personil : [];
    setHTML('personilGrid', personil.map((p) => {
      const foto = safeUrl(p.foto);
      const avatar = foto
        ? `<img class="personil-photo" src="${esc(foto)}" alt="${esc(p.nama || 'Foto personil')}" loading="lazy">`
        : `<div class="personil-photo personil-photo-fallback" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M20 21a8 8 0 10-16 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.6"/></svg></div>`;
      const pendidikan = (p.pendidikan || '').toString().trim();
      const email = (p.email || '').toString().trim();
      const alamat = (p.alamat || '').toString().trim();
      const detailRows = [
        pendidikan ? `<div class="personil-detail-row"><span class="personil-detail-label">Pendidikan Terakhir</span><span class="personil-detail-value">${esc(pendidikan)}</span></div>` : '',
        email ? `<div class="personil-detail-row"><span class="personil-detail-label">Email</span><span class="personil-detail-value"><a href="mailto:${esc(email)}">${esc(email)}</a></span></div>` : '',
        alamat ? `<div class="personil-detail-row"><span class="personil-detail-label">Alamat</span><span class="personil-detail-value">${nl2br(alamat)}</span></div>` : ''
      ].filter(Boolean).join('');
      return `
        <article class="personil-card">
          <div class="personil-photo-wrap">${avatar}</div>
          <div class="personil-body">
            <p class="personil-name">${esc(p.nama || '')}</p>
            <p class="personil-role">${esc(p.jabatan || '')}</p>
            ${detailRows ? `<div class="personil-details">${detailRows}</div>` : ''}
            <p class="personil-contact"><span class="personil-contact-label">Kontak:</span> ${esc(p.kontak || '-')}</p>
          </div>
        </article>`;
    }).join(''));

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

    setHTML('programList', programItems.map((item, idx) => {
      const tipe = item.tipe || 'dokumen';
      const dokumen = Array.isArray(item.dokumen) ? item.dokumen : [];
      const inovasiOpd = Array.isArray(item.inovasiOpd) ? item.inovasiOpd : [];
      let detailHTML = '';

      if (tipe === 'inovasi-opd') {
        const list = inovasiOpd.map((inv) => {
          const url = safeUrl(inv.dokumen || ((Array.isArray(inv.indikator) && inv.indikator[0]) ? inv.indikator[0].file : ''));
          const dokumenAksi = url
            ? `<a class="indikator-link" href="${esc(url)}" target="_blank" rel="noopener" download>Unduh <span class="file-badge">${esc(fileLabel(url))}</span></a>`
            : `<span class="indikator-empty">Belum ada dokumen</span>`;
          return `
            <div class="inovasi-card">
              <div class="inovasi-card-head">
                <div>
                  <p class="inovasi-name">${esc(inv.namaInovasi || 'Inovasi OPD')}</p>
                  <p class="inovasi-meta">${esc(inv.opd || '')}${inv.tahun ? ' · ' + esc(inv.tahun) : ''}</p>
                </div>
                <span class="program-tag${tagColorClass(item.warnaTag)}">Inovasi OPD</span>
              </div>
              ${inv.ringkasan ? `<p class="inovasi-ringkasan">${esc(inv.ringkasan)}</p>` : ''}
              <details class="indikator-details">
                <summary class="indikator-summary">
                  <span>Dokumen Inovasi</span>
                  <svg class="indikator-summary-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </summary>
                <div class="indikator-wrap">
                  <ul class="indikator-list">
                    <li class="indikator-item">
                      <span class="indikator-no">01</span>
                      <span class="indikator-name">Dokumen Inovasi</span>
                      <span class="indikator-action">${dokumenAksi}</span>
                    </li>
                  </ul>
                </div>
              </details>
            </div>`;
        }).join('');
        detailHTML = `
          <div class="program-detail-inner">
            <div class="program-detail-head">
              <p class="program-detail-title">Daftar Inovasi OPD</p>
              <p class="program-detail-sub">Nama inovasi beserta dokumen inovasi yang dapat diunduh (PDF/JPG/PNG).</p>
            </div>
            <div class="inovasi-list">${list || '<p class="empty-note">Belum ada data inovasi OPD. Silakan tambahkan melalui panel admin.</p>'}</div>
          </div>`;
      } else {
        const list = dokumen.map((doc) => {
          const url = safeUrl(doc.file);
          const action = url
            ? `<a class="doc-download" href="${esc(url)}" target="_blank" rel="noopener" download>${fileIcon(url)}<span>Unduh ${esc(fileLabel(url))}</span></a>`
            : `<span class="doc-empty">File belum tersedia</span>`;
          return `
            <div class="doc-item">
              <div class="doc-icon" aria-hidden="true">${fileIcon(url || 'pdf')}</div>
              <div class="doc-main">
                <p class="doc-title">${esc(doc.judul || 'Dokumen')}</p>
                <p class="doc-meta">${esc(doc.tahun || '')}${doc.tahun && doc.deskripsi ? ' · ' : ''}${esc(doc.deskripsi || '')}</p>
              </div>
              <div class="doc-action">${action}</div>
            </div>`;
        }).join('');
        const title = tipe === 'dokumen' && (item.judul || '').toLowerCase().includes('pentahelix') ? 'Dokumen Pendukung' : 'Daftar Dokumen';
        const sub = 'Dokumen dapat diunduh oleh publik (PDF/JPG/PNG/dokumen).';
        detailHTML = `
          <div class="program-detail-inner">
            <div class="program-detail-head">
              <p class="program-detail-title">${esc(title)}</p>
              <p class="program-detail-sub">${esc(sub)}</p>
            </div>
            <div class="doc-list">${list || '<p class="empty-note">Belum ada dokumen. Silakan tambahkan melalui panel admin.</p>'}</div>
          </div>`;
      }

      const detailId = `program-detail-${idx}`;
      return `
        <article class="program-card">
          <div class="program-num">${esc(item.nomor || '')}</div>
          <div class="program-body">
            <span class="program-tag${tagColorClass(item.warnaTag)}">${esc(item.tag || '')}</span>
            <h3 class="program-title">${esc(item.judul || '')}</h3>
            <p class="program-desc">${esc(item.deskripsi || '')}</p>
            <button class="program-toggle" type="button" aria-expanded="false" aria-controls="${detailId}" data-target="${detailId}">
              <span class="program-toggle-label">Lihat daftar & dokumen</span>
              <svg class="program-toggle-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="program-detail" id="${detailId}" hidden>${detailHTML}</div>
          </div>
        </article>`;
    }).join(''));

    // Kedai Inovasi
    const kedai = data.kedaiInovasi || {};
    setText('kedaiEyebrow', kedai.eyebrow || 'Kedai Inovasi');
    setText('kedaiJudul', kedai.judul || '');
    setText('kedaiDeskripsi', kedai.deskripsi || '');
    setText('kedaiDeskripsiLengkap', kedai.deskripsiLengkap || '');
    const kedaiLogo = document.getElementById('kedaiLogo');
    if (kedaiLogo) {
      const logo = safeUrl(kedai.logo) || 'assets/kedai-inovasi.png';
      kedaiLogo.setAttribute('src', logo);
      kedaiLogo.setAttribute('alt', kedai.logoAlt || 'Logo Kedai Inovasi');
    }

    // Berita
    const berita = Array.isArray(kedai.berita) ? kedai.berita : [];
    setHTML('beritaList', berita.map((b) => {
      const img = safeUrl(b.gambar);
      const cover = img
        ? `<div class="berita-cover"><img src="${esc(img)}" alt="${esc(b.judul || 'Gambar berita')}" loading="lazy"></div>`
        : `<div class="berita-cover berita-cover-fallback" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 5h16v14H4V5z" stroke="currentColor" stroke-width="1.6"/><path d="M8 10h8M8 14h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>`;
      return `
        <article class="berita-card">
          ${cover}
          <div class="berita-body">
            <p class="berita-date">${esc(formatDate(b.tanggal))}</p>
            <h4 class="berita-title">${esc(b.judul || '')}</h4>
            <p class="berita-excerpt">${esc(b.ringkasan || '')}</p>
            ${b.isi ? `<details class="berita-detail"><summary>Baca selengkapnya</summary><div class="berita-content">${nl2br(b.isi)}</div></details>` : ''}
          </div>
        </article>`;
    }).join('') || '<p class="empty-note">Belum ada berita. Silakan tambahkan melalui panel admin.</p>');

    // Lomba
    const lomba = kedai.lomba || {};
    setText('lombaJudul', lomba.judul || 'Lomba Inovasi Daerah');
    setText('lombaDeskripsi', lomba.deskripsi || '');
    setText('lombaCatatanAkses', lomba.catatanAkses || '');
    window.__SITE_LOMBA_FORM_URL__ = lomba.formUrl || '';

    const indikator = Array.isArray(lomba.indikator) ? lomba.indikator : [];
    setHTML('lombaIndikatorList', indikator.map((ind, i) => {
      const code = String(ind.kode || String.fromCharCode(97 + i)).toLowerCase();
      const deskripsi = ind.deskripsi ? `<p class="indikator-form-desc">${esc(ind.deskripsi)}</p>` : '';
      return `
        <div class="indikator-form-item">
          <div class="indikator-form-label">
            <span class="indikator-form-code">${esc(code)}.</span>
            <span>${esc(ind.nama || '')}</span>
          </div>
          ${deskripsi}
          <p class="indikator-form-hint">Siapkan dokumen pendukung (PDF/JPG/PNG) untuk diunggah di Google Form.</p>
        </div>`;
    }).join(''));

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

  function initReveal() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.classList.add('has-reveal');
    const selectors = [
      '.hero-copy',
      '.section-heading',
      '.about-visual',
      '.about-content',
      '.about-point',
      '.personil-card',
      '.fokus-card',
      '.program-card',
      '.kedai-deskripsi-card',
      '.kedai-tabs',
      '.berita-card',
      '.lomba-intro',
      '.lomba-gate-card',
      '.indikator-form-item',
      '.kontak-info',
      '.kontak-item',
      '.kontak-card',
      '.quote-band-inner'
    ];
    const els = Array.from(document.querySelectorAll(selectors.join(',')));
    els.forEach((el, i) => {
      el.classList.add('reveal');
      // small stagger inside the same parent for nicer flow
      const parent = el.parentElement;
      if (parent) {
        const sibs = Array.from(parent.children).filter((c) => c.matches && c.matches(selectors.join(',')));
        const idx = Math.max(0, sibs.indexOf(el));
        el.style.setProperty('--reveal-delay', ((idx % 6) * 70) + 'ms');
      } else {
        el.style.setProperty('--reveal-delay', ((i % 6) * 70) + 'ms');
      }
    });

    const show = (el) => el.classList.add('is-visible');
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  }

  // -----------------------------
  // Load data then init
  // -----------------------------
  async function loadData() {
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
      const navH = navbar ? navbar.getBoundingClientRect().height : 0;
      const offset = Math.max(120, navH + 20);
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

    // Program toggles
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest('.program-toggle');
      if (!btn) return;
      const id = btn.getAttribute('data-target');
      const panel = id ? document.getElementById(id) : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel.hidden = expanded;
      const label = btn.querySelector('.program-toggle-label');
      if (label) label.textContent = expanded ? 'Lihat daftar & dokumen' : 'Sembunyikan daftar';
    });

    // Kedai tabs
    const kedaiTabs = Array.from(document.querySelectorAll('.kedai-tab[data-tab]'));
    const kedaiPanels = Array.from(document.querySelectorAll('.kedai-panel[data-panel]'));
    const setKedaiTab = (name) => {
      kedaiTabs.forEach((tab) => {
        const active = tab.getAttribute('data-tab') === name;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });
      kedaiPanels.forEach((panel) => {
        const active = panel.getAttribute('data-panel') === name;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    };
    kedaiTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const name = tab.getAttribute('data-tab') || 'deskripsi';
        setKedaiTab(name);
      });
    });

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

    // Lomba: link Google Form (opsi 5B). URL diambil dari data kedaiInovasi.lomba.formUrl (fallback placeholder).
    const lombaFormLink = $('lombaFormLink');
    const lombaFormLinkNote = $('lombaFormLinkNote');
    const lombaFormUrl = (window.__SITE_LOMBA_FORM_URL__ || '').trim();
    if (lombaFormLink) {
      if (lombaFormUrl && lombaFormUrl !== '#') {
        lombaFormLink.href = lombaFormUrl;
        lombaFormLink.classList.remove('is-disabled');
        if (lombaFormLinkNote) lombaFormLinkNote.textContent = 'Form dibuka di tab baru (Google Form).';
      } else {
        lombaFormLink.href = '#';
        lombaFormLink.addEventListener('click', (e) => {
          e.preventDefault();
          if (lombaFormLinkNote) lombaFormLinkNote.textContent = 'Link Google Form belum diisi admin. (Isi di admin: Kedai Inovasi → Lomba Inovasi → Link Google Form)';
        });
      }
    }
  }

  // Boot
  loadData().then((data) => {
    if (data) render(data);
    initReveal();
    initInteractions();
  });
})();
