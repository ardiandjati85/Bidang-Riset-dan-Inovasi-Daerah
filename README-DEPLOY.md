# Panduan Deploy & Edit Website (Admin)

Website ini sudah disiapkan agar:
- **Publik (gratis)** lewat **Netlify**.
- **Bisa diedit langsung lewat panel admin** di `/admin/` (tanpa edit kode) oleh kamu sendiri.
- **Seluruh isi/konten** (teks, menu, daftar fokus/program, kontak, footer, dll) bisa diedit dari admin.

## Struktur penting
- `index.html` — kerangka halaman.
- `style.css` — tampilan.
- `script.js` — merender konten dari data.
- `data/site.json` — **sumber seluruh isi website** (yang diedit admin).
- `data/site.js` — salinan data untuk dibaca saat dibuka langsung dari file lokal.
- `admin/` — panel admin (Decap CMS).
- `assets/` — logo & gambar.

## Cara publish ke publik (gratis, paling mudah: Netlify)

### Opsi A — Drag & Drop (paling cepat, tanpa akun Git)
1. Buka https://app.netlify.com/drop
2. Drag & drop **folder** `web-riset-inovasi` ke halaman itu.
3. Selesai — kamu dapat URL publik (mis. `https://nama-acak.netlify.app`).

Catatan opsi A: web langsung online, tapi **panel /admin untuk edit di browser** butuh Git backend (lihat Opsi B). Kalau pakai opsi A, edit konten lewat file `data/site.json` lalu upload ulang (atau ganti ke Opsi B).

### Opsi B — Disarankan (publik + bisa edit langsung di /admin)
Ini yang memenuhi kebutuhan "bisa langsung edit di tempat khusus untuk admin".

1. Buat akun GitHub (gratis) dan buat repository baru (mis. `web-riset-inovasi`).
2. Upload seluruh isi folder `web-riset-inovasi` ke repository itu (bisa lewat tombol "Upload files" di GitHub, tidak perlu git di laptop).
3. Buka https://app.netlify.com → **Add new site** → **Import an existing project** → pilih repo GitHub tadi.
   - Build command: (kosongkan)
   - Publish directory: `/` (root)
4. Setelah site jadi, di Netlify buka: **Site configuration / Integrations / Identity** (atau **Identity**)
   - Aktifkan **Identity**.
   - Di **Identity > Registration**, set ke **Invite only** (biar cuma kamu).
   - Di **Identity > Services**, aktifkan **Git Gateway**.
5. Di **Identity**, klik **Invite users** → masukkan email kamu sendiri → buka email undangan → set password.
6. Buka `https://NAMA-SITE-KAMU.netlify.app/admin/`
   - Login dengan email/password yang tadi dibuat.
   - Edit konten di form "Semua Isi Website" → klik **Publish**.
   - Perubahan akan otomatis ter-commit ke repo dan site akan ter-update.

## Cara edit konten (setelah Opsi B aktif)
- Buka: `https://NAMA-SITE-KAMU.netlify.app/admin/`
- Login (khusus admin/kamu).
- Semua bagian bisa diedit: header/brand, menu, hero, tentang, fokus, program, kutipan, kontak, footer.
- Bisa tambah/hapus item (mis. tambah program/fokus/statistik) lewat tombol tambah (+) di list.

## Cara ganti logo
- Di admin: bagian **Brand / Header** → **Logo** → upload gambar.
- Atau ganti file `assets/logo-kabupaten-buru.png` (pertahankan nama file) lalu publish.

## Catatan
- Form "Kirim Pesan" memakai `mailto:` (membuka aplikasi email pengunjung). Kalau mau form tersimpan ke dashboard Netlify, bisa di-upgrade ke Netlify Forms.
- Karena ini situs statis, aman dan gratis di Netlify free tier.
