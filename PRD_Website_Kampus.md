# PRD: Website Kampus Politeknik Wahdah Islamiyah Makassar (poltekwim.ac.id)

**Versi:** 2.0
**Tanggal:** 29 Juli 2026
**Status:** Draft

---

## 1. Ringkasan Eksekutif

Dokumen ini menjelaskan kebutuhan pengembangan website resmi baru Politeknik Wahdah Islamiyah Makassar dengan domain **poltekwim.ac.id**, menggantikan website lama di uwais.ac.id. Website akan menampilkan profil kampus, berita/pengumuman, galeri kegiatan, direktori dosen & program studi, informasi Penerimaan Mahasiswa Baru (PMB), serta dilengkapi panel admin sederhana (single admin) untuk mengelola seluruh konten secara mandiri tanpa bantuan developer.

## 2. Latar Belakang & Tujuan

**Latar belakang:** Kampus ingin membangun ulang website resmi dengan domain baru (poltekwim.ac.id) untuk menggantikan website sebelumnya, dengan tampilan yang lebih segar (identitas warna teal) dan pengelolaan konten yang lebih mudah bagi admin.

**Tujuan produk:**
- Menyediakan informasi kampus yang akurat, lengkap, dan mudah diakses oleh masyarakat umum.
- Mendukung proses PMB dengan menyajikan informasi jalur pendaftaran, syarat, dan jadwal secara jelas.
- Memberikan kemudahan bagi admin untuk memperbarui konten (berita, galeri, direktori) tanpa keterlibatan teknis.
- Menghadirkan identitas visual baru yang konsisten (warna khas teal) di domain poltekwim.ac.id.

## 3. Target Pengguna

| Persona | Kebutuhan Utama |
|---|---|
| Masyarakat umum / calon mahasiswa & orang tua | Info kampus, profil, akreditasi, cara mendaftar (PMB), kontak |
| Pengunjung pencari berita/kegiatan kampus | Berita terbaru, galeri foto/video kegiatan |
| Pengunjung yang mencari info dosen/prodi | Direktori dosen, daftar fakultas & program studi |
| Admin kampus | Mengelola seluruh konten website dari satu panel |

## 4. Ruang Lingkup

### In Scope (Fase 1)
- Halaman publik: Beranda, Tentang Kampus, Program Studi, PMB (informasi, bukan sistem pendaftaran), Berita, Galeri, Direktori Dosen, Kontak
- Panel admin dengan single login untuk mengelola seluruh konten di atas
- Desain responsif (mobile, tablet, desktop) dengan identitas warna teal
- Website berbahasa Indonesia (satu bahasa saja)

### Out of Scope (Fase 1 — dapat menjadi Fase 2)
- Sistem pendaftaran online dengan transaksi/pembayaran (PMB di website baru bersifat informasi saja)
- Integrasi ke sistem akademik (SIAKAD, e-learning, perpustakaan, jurnal ilmiah) — sistem ini tetap berjalan terpisah dan cukup ditautkan sebagai link eksternal jika dibutuhkan
- Multi-role admin dengan alur approval (draft → review → publish)
- Dukungan multi-bahasa
- Aplikasi mobile native

## 5. Identitas & Branding

- **Warna utama:** Teal (sebagai ciri khas kampus), dikombinasikan dengan warna netral (putih/abu-abu) untuk keterbacaan
- **Bahasa:** Bahasa Indonesia sepenuhnya
- **Logo:** menggunakan logo kampus yang sudah ada saat ini (tidak ada perubahan logo)
- **Gaya desain:** mengacu pada gaya visual website sebelumnya, dengan penyesuaian aksen warna menjadi teal
- Tipografi & elemen visual detail lain dapat ditentukan pada tahap desain (UI design), merujuk pada warna teal sebagai dasar palet

## 6. Sitemap Halaman Publik

1. **Beranda** — highlight berita terbaru, banner PMB, sekilas profil kampus
2. **Tentang Kami** — sejarah singkat, identitas institusi
3. **Visi & Misi** — visi, misi, dan tujuan institusi
4. **Struktur Organisasi** — jajaran direktur, wakil direktur, kepala program studi
5. **Program Studi** — daftar & detail per prodi
6. **Direktori Dosen & Staff** — daftar dosen dengan filter per program studi
7. **Penerimaan Mahasiswa Baru (PMB)** — jalur pendaftaran, syarat, jadwal, biaya, FAQ (informasi saja)
8. **Berita & Pengumuman** — daftar berita, filter kategori/tanggal, halaman detail
9. **Galeri** — album foto/video per kegiatan/event
10. **Kontak & Lokasi** — alamat, peta, form kontak, media sosial

## 7. Modul Panel Admin

- **Login admin** — satu akun admin (username & password)
- **Dashboard** — ringkasan jumlah berita, galeri, dosen terdaftar
- **Manajemen Berita** — create/edit/delete, upload gambar, kategori, status draft/publish
- **Manajemen Galeri** — upload foto & video, pengelompokan per album/kegiatan
- **Manajemen Direktori Dosen** — CRUD data dosen (foto, nama, gelar, prodi, jabatan, kontak, bio singkat)
- **Manajemen Program Studi** — CRUD data program studi
- **Manajemen Halaman Statis** — edit konten Tentang Kami, Visi & Misi, Struktur Organisasi, PMB, Kontak via rich text editor
- **Pengaturan Umum** — logo, kontak, tautan media sosial, tautan sistem eksternal (jika ada), meta SEO dasar

## 8. Functional Requirements

### Sisi Publik
| ID | Requirement |
|---|---|
| FR-1 | Pengunjung dapat melihat daftar dan detail berita terbaru |
| FR-2 | Pengunjung dapat memfilter/mencari berita berdasarkan kategori atau tanggal |
| FR-3 | Pengunjung dapat melihat informasi PMB (syarat, jadwal, alur pendaftaran, biaya) |
| FR-4 | Pengunjung dapat menjelajah galeri foto/video berdasarkan album |
| FR-5 | Pengunjung dapat mencari dosen berdasarkan nama atau program studi |
| FR-6 | Pengunjung dapat menghubungi kampus melalui form kontak atau info kontak langsung |
| FR-7 | Seluruh halaman tampil responsif di desktop, tablet, dan mobile |

### Sisi Admin
| ID | Requirement |
|---|---|
| FR-8 | Admin dapat login dengan aman ke panel admin |
| FR-9 | Admin dapat membuat, mengedit, menghapus berita, termasuk upload gambar dan mengatur status draft/publish |
| FR-10 | Admin dapat mengelola galeri foto/video dan mengelompokkannya per album |
| FR-11 | Admin dapat mengelola (CRUD) data direktori dosen |
| FR-12 | Admin dapat mengedit konten halaman statis tanpa perlu menulis kode |
| FR-13 | Admin dapat mengelola data program studi |
| FR-14 | Admin dapat mengatur pengaturan umum website (logo, kontak, sosial media, tautan eksternal) |

## 9. Non-Functional Requirements

- **Performa:** waktu muat halaman idealnya di bawah 3 detik pada koneksi standar
- **SEO:** meta title/description dapat diatur per halaman & berita, sitemap.xml otomatis, URL yang bersih
- **Keamanan:** autentikasi admin, proteksi dari SQL injection/XSS, koneksi HTTPS
- **Aksesibilitas:** kontras warna memadai (termasuk saat menggunakan warna teal sebagai aksen), alt text pada gambar
- **Kompatibilitas:** mendukung browser modern (Chrome, Firefox, Safari, Edge)
- **Skalabilitas:** mampu menangani lonjakan traffic saat periode PMB berlangsung
- **Backup:** backup database berkala (disarankan harian)

## 10. Referensi Konten dari Website Sebelumnya

Berdasarkan website lama (uwais.ac.id), berikut konten inti yang sudah tersedia dan dapat dimigrasikan/disesuaikan untuk website baru:

- **Identitas Institusi:** Politeknik Wahdah Islamiyah Makassar, status Swasta, berlokasi di Makassar, Sulawesi Selatan
- **Sejarah:** institusi pendidikan tinggi vokasi didirikan oleh Yayasan Wahdah Islamiyah
- **Visi:** menjadi politeknik unggulan yang menghasilkan lulusan profesional, kompeten, dan berakhlak mulia berdasarkan nilai-nilai Islam
- **Misi:** 5 poin mencakup pendidikan vokasi, penelitian terapan, pengabdian masyarakat, pembinaan karakter, dan kerja sama industri
- **Tujuan Institusi:** 4 poin (lulusan kompeten, karakter Islami, penelitian terapan, kerja sama industri)
- **Struktur Organisasi:** Direktur, Wakil Direktur I/II/III, dan Kepala Program Studi
- **Program Studi:** Teknologi Rekayasa Komputer dan Jaringan (TRKJ), Akuntansi Lembaga Keuangan Syariah (ALKS), Manajemen Keuangan Sektor Publik (MKSP)
- **Sistem eksternal yang masih berjalan terpisah:** SIAKAD, E-Learning, Perpustakaan digital, Jurnal Ilmiah, PMB

*Catatan: konten di atas dikonfirmasi akan digunakan apa adanya (tidak direvisi) untuk website baru.*

## 11. Asumsi & Ketergantungan

- Domain website baru: **poltekwim.ac.id** (menggantikan website lama di uwais.ac.id)
- Konten awal (teks profil, foto, data dosen) disiapkan/dimigrasikan oleh pihak kampus, sebagian dapat merujuk pada konten website lama (lihat Bagian 10)
- Tidak ada integrasi ke sistem akademik (SIAKAD, e-learning, dll) di Fase 1 — sistem-sistem tersebut jika masih digunakan cukup ditautkan sebagai link eksternal, tidak dibangun ulang
- Website menggunakan satu bahasa saja, yaitu Bahasa Indonesia
- Identitas warna utama adalah teal, dengan logo & gaya desain mengikuti website sebelumnya
- Nama & identitas institusi (Politeknik Wahdah Islamiyah Makassar / UWAIS) tidak berubah meskipun domain berpindah ke poltekwim.ac.id
- Sistem eksternal (SIAKAD, E-Learning, Perpustakaan, Jurnal Ilmiah) tetap ditautkan di navigasi/footer, mengacu pada struktur link website sebelumnya

## 12. Rekomendasi Tumpukan Teknologi (Opsional)

Karena kebutuhan adalah CMS sederhana dengan single-admin, ada dua opsi yang bisa dipertimbangkan:

- **Opsi A — Custom build:** Next.js (frontend) + Laravel/Node.js (backend) + MySQL/PostgreSQL. Lebih fleksibel untuk pengembangan fitur lanjutan di masa depan.
- **Opsi B — CMS siap pakai:** WordPress dengan tema kustom (palet warna teal). Lebih cepat dibangun, panel admin sudah tersedia secara default.

*Catatan: ini rekomendasi awal, dapat disesuaikan dengan preferensi tim developer dan anggaran.*

## 13. Kriteria Sukses

- Seluruh konten (berita, galeri, direktori dosen) dapat dikelola penuh oleh admin tanpa bantuan developer
- Proses publikasi berita baru dari draft ke publish dapat dilakukan dalam waktu singkat
- Website dapat diakses dengan baik di perangkat mobile
- Identitas visual baru (teal) tampil konsisten di seluruh halaman

## 14. Roadmap Pengembangan (Saran)

- **Fase 1 (MVP):** seluruh scope di atas — halaman publik inti + panel admin dasar, dengan branding teal, domain poltekwim.ac.id
- **Fase 2 (opsional, jika dibutuhkan ke depan):** formulir pendaftaran PMB online, multi-role admin dengan alur approval, integrasi ke sistem akademik

## 15. Status Dokumen

Seluruh kebutuhan utama sudah dikonfirmasi:

- Identitas institusi (Politeknik Wahdah Islamiyah Makassar / UWAIS) tetap sama, hanya domain yang baru (poltekwim.ac.id)
- Konten inti (sejarah, visi misi, tujuan, struktur organisasi, program studi) digunakan apa adanya dari website lama
- Logo dan gaya desain mengikuti yang sudah ada, dengan aksen warna teal
- Tautan sistem eksternal (SIAKAD, E-Learning, Perpustakaan, Jurnal Ilmiah) dipertahankan

Dokumen ini siap dijadikan acuan untuk tahap desain (wireframe/UI) dan development.
