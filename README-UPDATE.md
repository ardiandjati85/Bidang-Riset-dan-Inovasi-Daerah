# Cara Update & Pakai Fitur Baru

## Update ke website yang sudah live (Netlify)
Karena web kamu deploy dari GitHub, cara update-nya:
1. Buka repo GitHub: https://github.com/ardiandjati85/Bidang-Riset-dan-Inovasi-Daerah
2. Upload/replace file-file yang berubah dari folder lokal:
   `C:\Users\IANOX\Documents\Default Project\web-riset-inovasi`
   File utama yang berubah:
   - `index.html`
   - `style.css`
   - `script.js`
   - `data/site.json`
   - `data/site.js`
   - `admin/config.yml`
3. Commit changes. Netlify akan auto-deploy.

## Yang bisa diedit admin (di /admin)
- Skor Indeks Inovasi Daerah (chart): isi `nilai` dan `tinggi` bar.
- Program:
  - Kajian & Riset Terapan: tambah dokumen (PDF/dokumen) + file unduhan.
  - Inkubasi Inovasi Daerah: tambah daftar Inovasi OPD + indikator + upload file PDF/JPG/PNG per indikator.
  - Kolaborasi Pentahelix: tambah dokumen pendukung.
- Kedai Inovasi:
  - Sub menu Deskripsi (teks).
  - Sub menu Berita Seputar Inovasi (tambah/edit/hapus berita).
  - Sub menu Lomba Inovasi (pengaturan teks & daftar indikator).
- Tentang: personil (foto, nama, jabatan, kontak).

## Catatan penting: Lomba Inovasi (upload oleh PIC OPD)
Form lomba dibuat dengan Netlify Forms + Netlify Identity (login).

Agar PIC OPD bisa login & upload:
1. Netlify > Project configuration > Identity: pastikan **Identity** aktif.
2. Identity > Registration: **Invite only** (sudah).
3. Identity > Services: aktifkan **Git Gateway** (untuk admin CMS).
4. Undang email PIC OPD lewat **Identity > Invite users** (atau biarkan mereka sign up jika kamu ubah kebijakan) — disarankan invite-only.
5. Untuk menerima file upload form di Netlify: buka **Forms** di dashboard Netlify (setelah deploy form terdeteksi) dan pastikan form `lomba-inovasi` menerima submission.
6. Di Netlify Forms, aktifkan notifikasi email jika ingin dapat pemberitahuan saat ada pengajuan.

Catatan: file upload form disimpan sebagai submission Netlify (bisa dilihat di dashboard Netlify), sedangkan konten website (berita/program/dokumen publik) dikelola lewat `/admin`.

## Indikator Lomba (sudah disiapkan)
a. Regulasi Inovasi Daerah
b. Ketersediaan dan peran SDM terhadap inovasi daerah
c. Dukungan anggaran
d. Alat Kerja
e. Bimtek inovasi
f. Program dan kegiatan inovasi Perangkat Daerah dalam RKPD
g. Keterlibatan aktor inovasi
h. Pelaksana inovasi daerah
i. Jejaring inovasi
j. Sosialisasi Inovasi Daerah
k. Pedoman teknis
l. Kemudahan informasi layanan
m. Kemudahan proses inovasi yang dihasilkan
n. Penyelesaian layanan pengaduan
o. Layanan Terintegrasi
p. Replikasi
q. Kecepatan penciptaan inovasi
r. Kemanfaatan inovasi
s. Monitoring dan Evaluasi Inovasi Daerah
t. Video inovasi daerah
u. Jumlah Inovasi Daerah
