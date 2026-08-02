require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const bcrypt = require('bcryptjs');

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // --- Program Studi ---
  const prodiData = [
    {
      kode: 'TRKJ',
      nama: 'Teknologi Rekayasa Komputer dan Jaringan',
      jenjang: 'D-IV (Sarjana Terapan)',
      akreditasi: 'Baik',
      deskripsi: 'Program studi yang mempersiapkan lulusan profesional di bidang teknologi informasi, jaringan komputer, dan keamanan siber. Kurikulum dirancang berbasis kompetensi industri dengan penekanan pada praktik langsung dan sertifikasi profesional.',
      profilLulusan: ['Network Engineer & Administrator', 'System Administrator', 'IT Support Specialist', 'Cyber Security Analyst', 'Cloud Infrastructure Engineer'],
      icon: 'Monitor',
      color: '#3b82f6',
      jumlahDosen: 8,
      jumlahMahasiswa: 120
    },
    {
      kode: 'ALKS',
      nama: 'Akuntansi Lembaga Keuangan Syariah',
      jenjang: 'D-III (Ahli Madya)',
      akreditasi: 'Baik',
      deskripsi: 'Program studi yang menghasilkan tenaga profesional di bidang akuntansi dengan keahlian khusus pada lembaga keuangan syariah. Mahasiswa dibekali pengetahuan akuntansi konvensional dan syariah serta pemahaman fiqh muamalah.',
      profilLulusan: ['Akuntan Lembaga Keuangan Syariah', 'Auditor Internal Syariah', 'Staff Perbankan Syariah', 'Konsultan Keuangan Syariah', 'Tax Planner'],
      icon: 'Calculator',
      color: '#10b981',
      jumlahDosen: 7,
      jumlahMahasiswa: 95
    },
    {
      kode: 'MKSP',
      nama: 'Manajemen Keuangan Sektor Publik',
      jenjang: 'D-III (Ahli Madya)',
      akreditasi: 'Baik',
      deskripsi: 'Program studi yang membekali mahasiswa dengan keahlian manajemen keuangan di lingkungan pemerintahan dan organisasi publik. Lulusan siap mengelola anggaran, pelaporan keuangan, dan tata kelola keuangan negara.',
      profilLulusan: ['Analis Keuangan Pemerintah', 'Pengelola Keuangan Daerah', 'Auditor Sektor Publik', 'Staff Keuangan BUMN/BUMD', 'Perencana Anggaran'],
      icon: 'Building2',
      color: '#f59e0b',
      jumlahDosen: 6,
      jumlahMahasiswa: 80
    }
  ];

  for (const prodi of prodiData) {
    await prisma.programStudi.upsert({
      where: { kode: prodi.kode },
      update: prodi,
      create: prodi
    });
  }
  console.log('✅ Program Studi seeded');

  // --- Dosen ---
  const dosenData = [
    { nama: 'Dr. Ahmad Fauzan', gelar: 'S.T., M.T., Ph.D.', prodi: 'TRKJ', jabatan: 'Direktur', email: 'ahmad.fauzan@poltekwim.ac.id', bio: 'Pakar jaringan komputer dengan pengalaman lebih dari 15 tahun di bidang teknologi informasi dan keamanan siber.', bidangKeahlian: ['Jaringan Komputer', 'Keamanan Siber', 'Cloud Computing'] },
    { nama: 'Ir. Siti Rahmawati', gelar: 'S.E., M.Ak.', prodi: 'ALKS', jabatan: 'Wakil Direktur I (Akademik)', email: 'siti.rahmawati@poltekwim.ac.id', bio: 'Akademisi berpengalaman di bidang akuntansi syariah.', bidangKeahlian: ['Akuntansi Syariah', 'Audit Syariah', 'Fiqh Muamalah'] },
    { nama: 'H. Muhammad Rizal', gelar: 'S.E., M.M.', prodi: 'MKSP', jabatan: 'Wakil Direktur II (Keuangan & Umum)', email: 'muhammad.rizal@poltekwim.ac.id', bio: 'Praktisi keuangan publik dengan latar belakang di pemerintahan daerah.', bidangKeahlian: ['Keuangan Publik', 'Manajemen Anggaran', 'Tata Kelola Pemerintahan'] },
    { nama: 'Ustadz Abdurrahman', gelar: 'Lc., M.A.', prodi: 'ALKS', jabatan: 'Wakil Direktur III (Kemahasiswaan)', email: 'abdurrahman@poltekwim.ac.id', bio: 'Lulusan universitas di Timur Tengah yang aktif dalam pembinaan karakter mahasiswa.', bidangKeahlian: ['Studi Islam', 'Fiqh Muamalah', 'Pembinaan Karakter'] },
    { nama: 'Andi Pratama', gelar: 'S.Kom., M.Cs.', prodi: 'TRKJ', jabatan: 'Kepala Program Studi TRKJ', email: 'andi.pratama@poltekwim.ac.id', bio: 'Spesialis di bidang pemrograman dan pengembangan perangkat lunak.', bidangKeahlian: ['Pemrograman', 'Basis Data', 'Rekayasa Perangkat Lunak'] },
    { nama: 'Hj. Fatimah Azzahra', gelar: 'S.E., M.Si.', prodi: 'ALKS', jabatan: 'Kepala Program Studi ALKS', email: 'fatimah.azzahra@poltekwim.ac.id', bio: 'Dosen senior akuntansi dengan keahlian di bidang akuntansi keuangan dan perpajakan.', bidangKeahlian: ['Akuntansi Keuangan', 'Perpajakan', 'Auditing'] },
    { nama: 'Muh. Ikhsan Baharuddin', gelar: 'S.E., M.E.', prodi: 'MKSP', jabatan: 'Kepala Program Studi MKSP', email: 'ikhsan.baharuddin@poltekwim.ac.id', bio: 'Ekonom yang fokus pada kebijakan fiskal dan manajemen keuangan daerah.', bidangKeahlian: ['Ekonomi Publik', 'Kebijakan Fiskal', 'Manajemen Keuangan Daerah'] },
    { nama: 'Nurhidayah', gelar: 'S.Kom., M.T.I.', prodi: 'TRKJ', jabatan: 'Dosen Tetap', email: 'nurhidayah@poltekwim.ac.id', bio: 'Peneliti aktif di bidang kecerdasan buatan dan analisis data.', bidangKeahlian: ['Kecerdasan Buatan', 'Data Science', 'Machine Learning'] },
    { nama: 'Arif Setiawan', gelar: 'S.Kom., M.Kom.', prodi: 'TRKJ', jabatan: 'Dosen Tetap', email: 'arif.setiawan@poltekwim.ac.id', bio: 'Spesialis jaringan dan infrastruktur IT.', bidangKeahlian: ['Jaringan Komputer', 'Infrastruktur IT', 'Cisco Networking'] },
    { nama: 'Dewi Safitri', gelar: 'S.T., M.Eng.', prodi: 'TRKJ', jabatan: 'Dosen Tetap', email: 'dewi.safitri@poltekwim.ac.id', bio: 'Ahli di bidang sistem embedded dan Internet of Things (IoT).', bidangKeahlian: ['Sistem Embedded', 'IoT', 'Elektronika Digital'] },
    { nama: 'Hasan Basri', gelar: 'S.E., M.Ak.', prodi: 'ALKS', jabatan: 'Dosen Tetap', email: 'hasan.basri@poltekwim.ac.id', bio: 'Praktisi akuntansi dengan pengalaman di lembaga keuangan syariah.', bidangKeahlian: ['Akuntansi Biaya', 'Manajemen Keuangan', 'Perbankan Syariah'] },
    { nama: 'Rahmadani', gelar: 'S.E., M.Si.', prodi: 'ALKS', jabatan: 'Dosen Tetap', email: 'rahmadani@poltekwim.ac.id', bio: 'Spesialis di bidang ekonomi Islam dan sistem keuangan syariah.', bidangKeahlian: ['Ekonomi Islam', 'Sistem Keuangan Syariah', 'Metodologi Penelitian'] },
    { nama: 'Syamsuddin', gelar: 'S.IP., M.Si.', prodi: 'MKSP', jabatan: 'Dosen Tetap', email: 'syamsuddin@poltekwim.ac.id', bio: 'Akademisi dengan latar belakang administrasi publik.', bidangKeahlian: ['Administrasi Publik', 'Good Governance', 'Kebijakan Publik'] },
    { nama: 'Aisyah Amini', gelar: 'S.E., M.M.', prodi: 'MKSP', jabatan: 'Dosen Tetap', email: 'aisyah.amini@poltekwim.ac.id', bio: 'Dosen dengan fokus pada manajemen sumber daya manusia di sektor publik.', bidangKeahlian: ['Manajemen SDM', 'Organisasi Publik', 'Perencanaan Strategis'] },
    { nama: 'Zulkifli Rahman', gelar: 'S.Kom., M.T.', prodi: 'TRKJ', jabatan: 'Dosen Tetap', email: 'zulkifli.rahman@poltekwim.ac.id', bio: 'Ahli keamanan informasi dan digital forensik.', bidangKeahlian: ['Keamanan Informasi', 'Digital Forensik', 'Ethical Hacking'] }
  ];

  // Clear existing dosen then insert fresh
  await prisma.dosen.deleteMany();
  for (const dosen of dosenData) {
    await prisma.dosen.create({ data: dosen });
  }
  console.log('✅ Dosen seeded');

  // --- Galeri ---
  const galeriData = [
    { judul: 'Wisuda Angkatan ke-5', deskripsi: 'Dokumentasi upacara wisuda angkatan ke-5 Politeknik Wahdah Islamiyah Makassar.', tanggal: '2026-06-28', jumlahFoto: 6, photos: [{ id: 1, caption: 'Prosesi wisuda di aula utama' }, { id: 2, caption: 'Wisudawan terbaik menerima penghargaan' }, { id: 3, caption: 'Foto bersama jajaran pimpinan' }, { id: 4, caption: 'Sesi foto keluarga wisudawan' }, { id: 5, caption: 'Dekorasi panggung wisuda' }, { id: 6, caption: 'Pelemparan toga' }] },
    { judul: 'Workshop Keamanan Siber', deskripsi: 'Workshop keamanan siber bersama BSSN untuk mahasiswa TRKJ.', tanggal: '2026-07-15', jumlahFoto: 5, photos: [{ id: 1, caption: 'Pembukaan workshop oleh Direktur' }, { id: 2, caption: 'Sesi hands-on penetration testing' }, { id: 3, caption: 'Peserta di laboratorium komputer' }, { id: 4, caption: 'Narasumber dari BSSN' }, { id: 5, caption: 'Penyerahan sertifikat' }] },
    { judul: 'Bakti Sosial Ramadhan', deskripsi: 'Rangkaian kegiatan bakti sosial mahasiswa POLTEKWIM selama bulan Ramadhan.', tanggal: '2026-06-01', jumlahFoto: 5, photos: [{ id: 1, caption: 'Pembagian takjil gratis' }, { id: 2, caption: 'Santunan anak yatim' }, { id: 3, caption: 'Buka puasa bersama warga' }, { id: 4, caption: 'Persiapan paket sembako' }, { id: 5, caption: 'Foto bersama relawan' }] },
    { judul: 'Peresmian Laboratorium Jaringan', deskripsi: 'Peresmian laboratorium jaringan komputer baru dengan perangkat Cisco.', tanggal: '2026-06-15', jumlahFoto: 4, photos: [{ id: 1, caption: 'Pemotongan pita peresmian' }, { id: 2, caption: 'Tur laboratorium baru' }, { id: 3, caption: 'Perangkat Cisco terpasang' }, { id: 4, caption: 'Praktikum pertama di lab baru' }] },
    { judul: 'Seminar Nasional Digitalisasi', deskripsi: 'Seminar nasional bertema Digitalisasi Keuangan Publik di Era 5.0.', tanggal: '2026-05-20', jumlahFoto: 4, photos: [{ id: 1, caption: 'Keynote speaker dari Kemenkeu' }, { id: 2, caption: 'Sesi panel diskusi' }, { id: 3, caption: 'Peserta seminar' }, { id: 4, caption: 'Networking session' }] }
  ];

  await prisma.galeri.deleteMany();
  for (const album of galeriData) {
    await prisma.galeri.create({ data: album });
  }
  console.log('✅ Galeri seeded');

  // --- Halaman Statis ---
  const statisData = [
    {
      slug: 'sejarah',
      judul: 'Sejarah',
      konten: 'Politeknik Wahdah Islamiyah Makassar (POLTEKWIM) adalah institusi pendidikan tinggi vokasi yang didirikan oleh Yayasan Wahdah Islamiyah, sebuah organisasi Islam yang berpusat di Makassar, Sulawesi Selatan.\n\nSebagai politeknik yang bernaung di bawah organisasi dakwah terkemuka, POLTEKWIM mengedepankan integrasi antara keilmuan profesional dan nilai-nilai keislaman. Kampus ini hadir untuk menjawab kebutuhan tenaga kerja terampil yang tidak hanya kompeten secara teknis, tetapi juga memiliki karakter dan akhlak mulia berdasarkan ajaran Islam.\n\nDengan status sebagai perguruan tinggi swasta, POLTEKWIM berkomitmen untuk terus berkembang dan berkontribusi dalam mencerdaskan kehidupan bangsa melalui pendidikan vokasi yang berkualitas.'
    },
    {
      slug: 'visi',
      judul: 'Visi',
      konten: 'Menjadi politeknik unggulan yang menghasilkan lulusan profesional, kompeten, dan berakhlak mulia berdasarkan nilai-nilai Islam.'
    },
    {
      slug: 'misi',
      judul: 'Misi',
      konten: JSON.stringify([
        'Menyelenggarakan pendidikan vokasi yang berkualitas dan relevan dengan kebutuhan industri serta perkembangan teknologi.',
        'Melaksanakan penelitian terapan yang memberikan kontribusi nyata bagi masyarakat dan dunia industri.',
        'Menyelenggarakan pengabdian kepada masyarakat sebagai wujud tanggung jawab sosial institusi.',
        'Membina karakter mahasiswa yang berakhlak mulia, profesional, dan memiliki integritas berdasarkan nilai-nilai Islam.',
        'Menjalin kerja sama strategis dengan industri, pemerintah, dan institusi pendidikan dalam dan luar negeri.'
      ])
    },
    {
      slug: 'tujuan',
      judul: 'Tujuan',
      konten: JSON.stringify([
        'Menghasilkan lulusan yang kompeten, terampil, dan siap bersaing di dunia kerja nasional maupun internasional.',
        'Membentuk karakter lulusan yang Islami, berintegritas, dan memiliki kepedulian sosial yang tinggi.',
        'Menghasilkan penelitian terapan yang bermanfaat dan dapat diimplementasikan untuk kemajuan masyarakat.',
        'Membangun jaringan kerja sama yang kuat dengan dunia industri dan institusi pemerintah untuk mendukung pengembangan kompetensi mahasiswa.'
      ])
    },
    {
      slug: 'pmb',
      judul: 'Penerimaan Mahasiswa Baru',
      konten: JSON.stringify({
        tahunAkademik: '2026/2027',
        gelombang: 'Gelombang II',
        periode: '1 Agustus — 30 September 2026',
        jalurPendaftaran: [
          { nama: 'Jalur Reguler', deskripsi: 'Pendaftaran umum terbuka untuk semua lulusan SMA/SMK/MA sederajat.', icon: 'UserPlus' },
          { nama: 'Jalur Prestasi', deskripsi: 'Untuk calon mahasiswa dengan prestasi akademik atau non-akademik yang dibuktikan dengan piagam/sertifikat.', icon: 'Award' },
          { nama: 'Jalur Beasiswa', deskripsi: 'Program beasiswa penuh maupun parsial bagi mahasiswa berprestasi dan/atau dari keluarga kurang mampu.', icon: 'GraduationCap' }
        ],
        syarat: [
          'Lulusan SMA/SMK/MA atau sederajat',
          'Mengisi formulir pendaftaran online atau offline',
          'Fotokopi ijazah dan transkrip nilai (legalisir)',
          'Fotokopi KTP dan Kartu Keluarga',
          'Pas foto 3x4 berwarna (4 lembar)',
          'Surat keterangan sehat dari dokter',
          'Surat rekomendasi (untuk jalur beasiswa)'
        ],
        biaya: [
          { prodi: 'TRKJ (D-IV)', pendaftaran: 'Rp 250.000', spp: 'Rp 3.500.000/semester', praktikum: 'Rp 500.000/semester' },
          { prodi: 'ALKS (D-III)', pendaftaran: 'Rp 200.000', spp: 'Rp 3.000.000/semester', praktikum: 'Rp 300.000/semester' },
          { prodi: 'MKSP (D-III)', pendaftaran: 'Rp 200.000', spp: 'Rp 3.000.000/semester', praktikum: 'Rp 300.000/semester' }
        ],
        alurPendaftaran: [
          { step: 1, judul: 'Registrasi Online', deskripsi: 'Isi formulir pendaftaran di website PMB atau datang langsung ke kampus' },
          { step: 2, judul: 'Upload Berkas', deskripsi: 'Lengkapi dan upload seluruh berkas persyaratan yang diminta' },
          { step: 3, judul: 'Bayar Biaya Pendaftaran', deskripsi: 'Lakukan pembayaran biaya pendaftaran melalui bank yang ditentukan' },
          { step: 4, judul: 'Tes Seleksi', deskripsi: 'Ikuti tes seleksi berupa tes tertulis dan wawancara' },
          { step: 5, judul: 'Pengumuman', deskripsi: 'Cek hasil seleksi di website atau media sosial resmi kampus' },
          { step: 6, judul: 'Daftar Ulang', deskripsi: 'Lakukan daftar ulang dan pembayaran SPP semester pertama' }
        ],
        faq: [
          { pertanyaan: 'Apakah ada program beasiswa di POLTEKWIM?', jawaban: 'Ya, POLTEKWIM menyediakan beberapa jenis beasiswa, termasuk beasiswa prestasi akademik, beasiswa hafidz Al-Quran, dan beasiswa bagi mahasiswa dari keluarga kurang mampu.' },
          { pertanyaan: 'Bagaimana cara mendaftar?', jawaban: 'Pendaftaran dapat dilakukan secara online melalui website PMB atau secara offline dengan datang langsung ke kampus.' },
          { pertanyaan: 'Apakah lulusan SMK bisa mendaftar?', jawaban: 'Tentu. POLTEKWIM menerima lulusan dari semua jenis sekolah menengah: SMA, SMK, MA, dan sederajat.' },
          { pertanyaan: 'Kapan jadwal tes seleksi?', jawaban: 'Jadwal tes seleksi akan diumumkan setelah penutupan pendaftaran setiap gelombang.' },
          { pertanyaan: 'Apakah ada asrama mahasiswa?', jawaban: 'Saat ini POLTEKWIM belum menyediakan asrama. Namun, kampus dapat membantu mahasiswa dari luar daerah untuk mencari akomodasi.' },
          { pertanyaan: 'Berapa lama masa studi?', jawaban: 'Masa studi untuk program D-III adalah 6 semester (3 tahun), sedangkan program D-IV/Sarjana Terapan adalah 8 semester (4 tahun).' }
        ]
      })
    }
  ];

  for (const page of statisData) {
    await prisma.halamanStatis.upsert({
      where: { slug: page.slug },
      update: { judul: page.judul, konten: page.konten },
      create: page
    });
  }
  console.log('✅ Halaman Statis seeded');

  // --- Pengaturan (Kontak & Statistik) ---
  const pengaturanData = {
    'alamat': 'Jl. Inspeksi PAM Manggala (Samping IAI STIBA Makassar), Kota Makassar',
    'telepon': '082349502339',
    'whatsapp': '082349502339',
    'email': 'admin@poltekwim.ac.id',
    'website': 'https://poltekwim.ac.id',
    'jamKerja': 'Senin — Jumat: 08:00 — 16:00 WITA',
    'sosialMedia': JSON.stringify({
      instagram: 'https://instagram.com/poltekwim_official',
      facebook: 'https://facebook.com/poltekwimmakassar',
      youtube: 'https://youtube.com/@poltekwim',
      tiktok: 'https://tiktok.com/@poltekwim'
    }),
    'sistemEksternal': JSON.stringify([
      { nama: 'SIAKAD', url: '#', deskripsi: 'Sistem Informasi Akademik' },
      { nama: 'E-Learning', url: '#', deskripsi: 'Platform Pembelajaran Daring' },
      { nama: 'Perpustakaan', url: '#', deskripsi: 'Perpustakaan Digital' },
      { nama: 'Jurnal Ilmiah', url: '#', deskripsi: 'Portal Jurnal Ilmiah' },
      { nama: 'PMB Online', url: 'https://pmb.uwais.ac.id/', deskripsi: 'Pendaftaran Mahasiswa Baru' }
    ]),
    'koordinat': JSON.stringify({ lat: -5.177, lng: 119.487 }),
    'statistik_programStudi': '3',
    'statistik_dosen': '19',
    'statistik_mahasiswaAktif': '18',
    'statistik_lulusan': '0',
    'statistik_akreditasi': 'Baik',
    'statistik_tahunBerdiri': '2025'
  };

  for (const [key, value] of Object.entries(pengaturanData)) {
    await prisma.pengaturan.upsert({
      where: { key },
      update: { value },
      create: { key, value }
    });
  }
  console.log('✅ Pengaturan seeded');

  // --- Admin User ---
  const existingAdmin = await prisma.user.findUnique({ where: { username: 'admin' } });
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await prisma.user.create({
      data: {
        username: 'admin',
        password: hashedPassword
      }
    });
    console.log('✅ Admin user seeded (username: admin, password: admin123)');
  } else {
    console.log('⏩ Admin user sudah ada, skip seeding user');
  }

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
