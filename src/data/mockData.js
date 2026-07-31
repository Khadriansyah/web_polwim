// ============================================
// Mock Data — Politeknik Wahdah Islamiyah Makassar
// ============================================

// --- Program Studi ---
export const programStudi = [
  {
    id: 1,
    kode: 'TRKJ',
    nama: 'Teknologi Rekayasa Komputer dan Jaringan',
    jenjang: 'D-IV (Sarjana Terapan)',
    akreditasi: 'Baik',
    deskripsi: 'Program studi yang mempersiapkan lulusan profesional di bidang teknologi informasi, jaringan komputer, dan keamanan siber. Kurikulum dirancang berbasis kompetensi industri dengan penekanan pada praktik langsung dan sertifikasi profesional.',
    profilLulusan: [
      'Network Engineer & Administrator',
      'System Administrator',
      'IT Support Specialist',
      'Cyber Security Analyst',
      'Cloud Infrastructure Engineer'
    ],
    icon: 'Monitor',
    color: '#3b82f6',
    jumlahDosen: 8,
    jumlahMahasiswa: 120
  },
  {
    id: 2,
    kode: 'ALKS',
    nama: 'Akuntansi Lembaga Keuangan Syariah',
    jenjang: 'D-III (Ahli Madya)',
    akreditasi: 'Baik',
    deskripsi: 'Program studi yang menghasilkan tenaga profesional di bidang akuntansi dengan keahlian khusus pada lembaga keuangan syariah. Mahasiswa dibekali pengetahuan akuntansi konvensional dan syariah serta pemahaman fiqh muamalah.',
    profilLulusan: [
      'Akuntan Lembaga Keuangan Syariah',
      'Auditor Internal Syariah',
      'Staff Perbankan Syariah',
      'Konsultan Keuangan Syariah',
      'Tax Planner'
    ],
    icon: 'Calculator',
    color: '#10b981',
    jumlahDosen: 7,
    jumlahMahasiswa: 95
  },
  {
    id: 3,
    kode: 'MKSP',
    nama: 'Manajemen Keuangan Sektor Publik',
    jenjang: 'D-III (Ahli Madya)',
    akreditasi: 'Baik',
    deskripsi: 'Program studi yang membekali mahasiswa dengan keahlian manajemen keuangan di lingkungan pemerintahan dan organisasi publik. Lulusan siap mengelola anggaran, pelaporan keuangan, dan tata kelola keuangan negara.',
    profilLulusan: [
      'Analis Keuangan Pemerintah',
      'Pengelola Keuangan Daerah',
      'Auditor Sektor Publik',
      'Staff Keuangan BUMN/BUMD',
      'Perencana Anggaran'
    ],
    icon: 'Building2',
    color: '#f59e0b',
    jumlahDosen: 6,
    jumlahMahasiswa: 80
  }
];

// --- Dosen ---
export const dosenList = [
  {
    id: 1, nama: 'Dr. Ahmad Fauzan', gelar: 'S.T., M.T., Ph.D.', prodi: 'TRKJ',
    jabatan: 'Direktur', email: 'ahmad.fauzan@polwim.ac.id',
    bio: 'Pakar jaringan komputer dengan pengalaman lebih dari 15 tahun di bidang teknologi informasi dan keamanan siber. Aktif dalam penelitian terapan dan pengembangan kurikulum berbasis industri.',
    bidangKeahlian: ['Jaringan Komputer', 'Keamanan Siber', 'Cloud Computing']
  },
  {
    id: 2, nama: 'Ir. Siti Rahmawati', gelar: 'S.E., M.Ak.', prodi: 'ALKS',
    jabatan: 'Wakil Direktur I (Akademik)', email: 'siti.rahmawati@polwim.ac.id',
    bio: 'Akademisi berpengalaman di bidang akuntansi syariah dengan fokus penelitian pada tata kelola keuangan lembaga keuangan syariah.',
    bidangKeahlian: ['Akuntansi Syariah', 'Audit Syariah', 'Fiqh Muamalah']
  },
  {
    id: 3, nama: 'H. Muhammad Rizal', gelar: 'S.E., M.M.', prodi: 'MKSP',
    jabatan: 'Wakil Direktur II (Keuangan & Umum)', email: 'muhammad.rizal@polwim.ac.id',
    bio: 'Praktisi keuangan publik dengan latar belakang di pemerintahan daerah. Berpengalaman dalam pengelolaan anggaran dan pelaporan keuangan sektor publik.',
    bidangKeahlian: ['Keuangan Publik', 'Manajemen Anggaran', 'Tata Kelola Pemerintahan']
  },
  {
    id: 4, nama: 'Ustadz Abdurrahman', gelar: 'Lc., M.A.', prodi: 'ALKS',
    jabatan: 'Wakil Direktur III (Kemahasiswaan)', email: 'abdurrahman@polwim.ac.id',
    bio: 'Lulusan universitas di Timur Tengah yang aktif dalam pembinaan karakter mahasiswa dan kegiatan dakwah kampus.',
    bidangKeahlian: ['Studi Islam', 'Fiqh Muamalah', 'Pembinaan Karakter']
  },
  {
    id: 5, nama: 'Andi Pratama', gelar: 'S.Kom., M.Cs.', prodi: 'TRKJ',
    jabatan: 'Kepala Program Studi TRKJ', email: 'andi.pratama@polwim.ac.id',
    bio: 'Spesialis di bidang pemrograman dan pengembangan perangkat lunak. Aktif dalam sertifikasi profesional IT dan pengembangan kurikulum berbasis kompetensi.',
    bidangKeahlian: ['Pemrograman', 'Basis Data', 'Rekayasa Perangkat Lunak']
  },
  {
    id: 6, nama: 'Hj. Fatimah Azzahra', gelar: 'S.E., M.Si.', prodi: 'ALKS',
    jabatan: 'Kepala Program Studi ALKS', email: 'fatimah.azzahra@polwim.ac.id',
    bio: 'Dosen senior akuntansi dengan keahlian di bidang akuntansi keuangan dan perpajakan. Berpengalaman sebagai auditor di kantor akuntan publik.',
    bidangKeahlian: ['Akuntansi Keuangan', 'Perpajakan', 'Auditing']
  },
  {
    id: 7, nama: 'Muh. Ikhsan Baharuddin', gelar: 'S.E., M.E.', prodi: 'MKSP',
    jabatan: 'Kepala Program Studi MKSP', email: 'ikhsan.baharuddin@polwim.ac.id',
    bio: 'Ekonom yang fokus pada kebijakan fiskal dan manajemen keuangan daerah. Aktif dalam penelitian kolaboratif dengan pemerintah daerah.',
    bidangKeahlian: ['Ekonomi Publik', 'Kebijakan Fiskal', 'Manajemen Keuangan Daerah']
  },
  {
    id: 8, nama: 'Nurhidayah', gelar: 'S.Kom., M.T.I.', prodi: 'TRKJ',
    jabatan: 'Dosen Tetap', email: 'nurhidayah@polwim.ac.id',
    bio: 'Peneliti aktif di bidang kecerdasan buatan dan analisis data. Memiliki sertifikasi di bidang data science dan machine learning.',
    bidangKeahlian: ['Kecerdasan Buatan', 'Data Science', 'Machine Learning']
  },
  {
    id: 9, nama: 'Arif Setiawan', gelar: 'S.Kom., M.Kom.', prodi: 'TRKJ',
    jabatan: 'Dosen Tetap', email: 'arif.setiawan@polwim.ac.id',
    bio: 'Spesialis jaringan dan infrastruktur IT. Pemegang sertifikasi Cisco (CCNA, CCNP) dan aktif sebagai trainer di program sertifikasi.',
    bidangKeahlian: ['Jaringan Komputer', 'Infrastruktur IT', 'Cisco Networking']
  },
  {
    id: 10, nama: 'Dewi Safitri', gelar: 'S.T., M.Eng.', prodi: 'TRKJ',
    jabatan: 'Dosen Tetap', email: 'dewi.safitri@polwim.ac.id',
    bio: 'Ahli di bidang sistem embedded dan Internet of Things (IoT). Aktif mengembangkan prototipe perangkat IoT untuk kebutuhan industri.',
    bidangKeahlian: ['Sistem Embedded', 'IoT', 'Elektronika Digital']
  },
  {
    id: 11, nama: 'Hasan Basri', gelar: 'S.E., M.Ak.', prodi: 'ALKS',
    jabatan: 'Dosen Tetap', email: 'hasan.basri@polwim.ac.id',
    bio: 'Praktisi akuntansi dengan pengalaman di lembaga keuangan syariah. Mengajar mata kuliah akuntansi biaya dan manajemen keuangan.',
    bidangKeahlian: ['Akuntansi Biaya', 'Manajemen Keuangan', 'Perbankan Syariah']
  },
  {
    id: 12, nama: 'Rahmadani', gelar: 'S.E., M.Si.', prodi: 'ALKS',
    jabatan: 'Dosen Tetap', email: 'rahmadani@polwim.ac.id',
    bio: 'Spesialis di bidang ekonomi Islam dan sistem keuangan syariah. Aktif menulis jurnal ilmiah tentang perkembangan ekonomi syariah di Indonesia.',
    bidangKeahlian: ['Ekonomi Islam', 'Sistem Keuangan Syariah', 'Metodologi Penelitian']
  },
  {
    id: 13, nama: 'Syamsuddin', gelar: 'S.IP., M.Si.', prodi: 'MKSP',
    jabatan: 'Dosen Tetap', email: 'syamsuddin@polwim.ac.id',
    bio: 'Akademisi dengan latar belakang administrasi publik. Berpengalaman dalam pelatihan tata kelola keuangan untuk pemerintah daerah.',
    bidangKeahlian: ['Administrasi Publik', 'Good Governance', 'Kebijakan Publik']
  },
  {
    id: 14, nama: 'Aisyah Amini', gelar: 'S.E., M.M.', prodi: 'MKSP',
    jabatan: 'Dosen Tetap', email: 'aisyah.amini@polwim.ac.id',
    bio: 'Dosen dengan fokus pada manajemen sumber daya manusia di sektor publik. Aktif dalam pelatihan peningkatan kapasitas aparatur sipil negara.',
    bidangKeahlian: ['Manajemen SDM', 'Organisasi Publik', 'Perencanaan Strategis']
  },
  {
    id: 15, nama: 'Zulkifli Rahman', gelar: 'S.Kom., M.T.', prodi: 'TRKJ',
    jabatan: 'Dosen Tetap', email: 'zulkifli.rahman@polwim.ac.id',
    bio: 'Ahli keamanan informasi dan digital forensik. Memiliki sertifikasi CEH dan aktif sebagai konsultan keamanan siber.',
    bidangKeahlian: ['Keamanan Informasi', 'Digital Forensik', 'Ethical Hacking']
  }
];

// --- Struktur Organisasi ---
export const strukturOrganisasi = [
  {
    level: 0,
    data: [
      { nama: 'Dr. Ahmad Fauzan, S.T., M.T., Ph.D.', jabatan: 'Direktur' }
    ]
  },
  {
    level: 1,
    data: [
      { nama: 'Ir. Siti Rahmawati, S.E., M.Ak.', jabatan: 'Wakil Direktur I (Akademik)' },
      { nama: 'H. Muhammad Rizal, S.E., M.M.', jabatan: 'Wakil Direktur II (Keuangan & Umum)' },
      { nama: 'Ustadz Abdurrahman, Lc., M.A.', jabatan: 'Wakil Direktur III (Kemahasiswaan)' }
    ]
  },
  {
    level: 2,
    data: [
      { nama: 'Andi Pratama, S.Kom., M.Cs.', jabatan: 'Kaprodi TRKJ', prodi: 'TRKJ' },
      { nama: 'Hj. Fatimah Azzahra, S.E., M.Si.', jabatan: 'Kaprodi ALKS', prodi: 'ALKS' },
      { nama: 'Muh. Ikhsan Baharuddin, S.E., M.E.', jabatan: 'Kaprodi MKSP', prodi: 'MKSP' }
    ]
  }
];

// --- Berita ---
export const beritaList = [
  {
    id: 1,
    judul: 'Polwim Raih Akreditasi "Baik" untuk Seluruh Program Studi',
    ringkasan: 'Politeknik Wahdah Islamiyah Makassar berhasil meraih akreditasi "Baik" dari BAN-PT untuk ketiga program studi yang diselenggarakan.',
    konten: `Politeknik Wahdah Islamiyah Makassar (POLWIM) dengan bangga mengumumkan bahwa seluruh program studi yang diselenggarakan telah berhasil meraih akreditasi "Baik" dari Badan Akreditasi Nasional Perguruan Tinggi (BAN-PT).\n\nPencapaian ini merupakan bukti komitmen institusi dalam menjaga dan meningkatkan mutu pendidikan vokasi yang diselenggarakan. Ketiga program studi — Teknologi Rekayasa Komputer dan Jaringan (TRKJ), Akuntansi Lembaga Keuangan Syariah (ALKS), dan Manajemen Keuangan Sektor Publik (MKSP) — masing-masing telah memenuhi standar mutu yang ditetapkan.\n\n"Akreditasi ini adalah hasil kerja keras seluruh civitas akademika. Kami akan terus berinovasi dan meningkatkan kualitas pendidikan untuk menghasilkan lulusan yang kompeten dan berakhlak mulia," ujar Direktur POLWIM, Dr. Ahmad Fauzan.`,
    kategori: 'Akademik',
    tanggal: '2026-07-25',
    penulis: 'Humas POLWIM'
  },
  {
    id: 2,
    judul: 'Pendaftaran Mahasiswa Baru Gelombang II Tahun Akademik 2026/2027 Dibuka',
    ringkasan: 'POLWIM membuka pendaftaran mahasiswa baru gelombang kedua untuk tahun akademik 2026/2027 dengan berbagai keringanan biaya.',
    konten: `Politeknik Wahdah Islamiyah Makassar membuka pendaftaran mahasiswa baru gelombang II untuk tahun akademik 2026/2027. Pendaftaran dibuka mulai 1 Agustus hingga 30 September 2026.\n\nPada gelombang ini, calon mahasiswa dapat mendaftar melalui jalur reguler dengan berbagai keringanan biaya pendidikan. Tersedia juga program beasiswa bagi mahasiswa berprestasi dan dari keluarga kurang mampu.\n\nUntuk informasi lengkap mengenai persyaratan dan prosedur pendaftaran, silakan kunjungi halaman PMB di website kami atau hubungi panitia PMB di nomor yang tertera.`,
    kategori: 'Pengumuman',
    tanggal: '2026-07-20',
    penulis: 'Panitia PMB'
  },
  {
    id: 3,
    judul: 'Workshop Keamanan Siber Bersama BSSN untuk Mahasiswa TRKJ',
    ringkasan: 'Program studi TRKJ menggelar workshop keamanan siber bekerja sama dengan Badan Siber dan Sandi Negara (BSSN).',
    konten: `Program studi Teknologi Rekayasa Komputer dan Jaringan (TRKJ) menyelenggarakan workshop keamanan siber selama dua hari bekerja sama dengan Badan Siber dan Sandi Negara (BSSN).\n\nWorkshop ini diikuti oleh seluruh mahasiswa TRKJ semester 4 ke atas dan menghadirkan narasumber praktisi dari BSSN. Materi yang dibahas meliputi dasar-dasar keamanan siber, teknik penetration testing, dan best practices dalam mengamankan infrastruktur digital.\n\nKegiatan ini merupakan bagian dari program link and match dengan industri dan lembaga pemerintah untuk memastikan kompetensi mahasiswa sesuai dengan kebutuhan dunia kerja.`,
    kategori: 'Kemahasiswaan',
    tanggal: '2026-07-15',
    penulis: 'Prodi TRKJ'
  },
  {
    id: 4,
    judul: 'Mahasiswa ALKS Juara 1 Lomba Akuntansi Syariah Tingkat Nasional',
    ringkasan: 'Tim mahasiswa program studi ALKS berhasil meraih juara pertama dalam kompetisi akuntansi syariah tingkat nasional.',
    konten: `Kabar membanggakan datang dari tim mahasiswa program studi Akuntansi Lembaga Keuangan Syariah (ALKS) yang berhasil meraih juara pertama dalam Kompetisi Akuntansi Syariah Nasional 2026 yang diselenggarakan di Jakarta.\n\nTim yang terdiri dari 3 mahasiswa ini berhasil mengalahkan peserta dari 45 perguruan tinggi lainnya di seluruh Indonesia. Kompetisi ini menguji kemampuan peserta dalam analisis kasus akuntansi syariah, penyusunan laporan keuangan lembaga keuangan syariah, dan presentasi solusi.\n\n"Prestasi ini membuktikan kualitas pendidikan di POLWIM, khususnya program studi ALKS, sudah setara dengan perguruan tinggi terkemuka lainnya," kata Kaprodi ALKS, Hj. Fatimah Azzahra.`,
    kategori: 'Kemahasiswaan',
    tanggal: '2026-07-10',
    penulis: 'Humas POLWIM'
  },
  {
    id: 5,
    judul: 'MoU dengan Pemerintah Kota Makassar untuk Program Magang MKSP',
    ringkasan: 'POLWIM menandatangani MoU dengan Pemkot Makassar untuk program magang mahasiswa MKSP di instansi pemerintahan.',
    konten: `Politeknik Wahdah Islamiyah Makassar resmi menandatangani nota kesepahaman (MoU) dengan Pemerintah Kota Makassar untuk penyelenggaraan program magang bagi mahasiswa program studi Manajemen Keuangan Sektor Publik (MKSP).\n\nMelalui kerja sama ini, mahasiswa MKSP akan mendapat kesempatan magang langsung di berbagai instansi pemerintahan kota Makassar, termasuk Badan Pengelola Keuangan dan Aset Daerah (BPKAD), Badan Perencanaan Pembangunan Daerah (BAPPEDA), dan dinas-dinas terkait.\n\nProgram ini bertujuan memberikan pengalaman kerja nyata kepada mahasiswa di lingkungan pemerintahan, sehingga lulusan MKSP siap terjun langsung ke dunia kerja sektor publik.`,
    kategori: 'Akademik',
    tanggal: '2026-07-05',
    penulis: 'Humas POLWIM'
  },
  {
    id: 6,
    judul: 'Wisuda Angkatan ke-5 POLWIM: 85 Lulusan Siap Berkarya',
    ringkasan: 'Politeknik Wahdah Islamiyah Makassar meluluskan 85 mahasiswa dari tiga program studi pada wisuda angkatan ke-5.',
    konten: `Politeknik Wahdah Islamiyah Makassar menggelar upacara wisuda angkatan ke-5 yang dihadiri oleh jajaran pimpinan, dosen, orang tua, dan tamu undangan. Sebanyak 85 wisudawan/wisudawati dari tiga program studi dinyatakan lulus.\n\nRincian lulusan: TRKJ sebanyak 35 orang, ALKS 28 orang, dan MKSP 22 orang. Lulusan terbaik diraih oleh mahasiswa TRKJ dengan IPK 3.95.\n\nDalam sambutannya, Direktur POLWIM menekankan pentingnya lulusan untuk terus mengembangkan kompetensi dan menjaga akhlak mulia di dunia kerja.`,
    kategori: 'Akademik',
    tanggal: '2026-06-28',
    penulis: 'Humas POLWIM'
  },
  {
    id: 7,
    judul: 'Kajian Rutin Kampus: Etika Profesional dalam Perspektif Islam',
    ringkasan: 'Kampus menggelar kajian rutin bulanan dengan tema etika profesional dari perspektif ajaran Islam.',
    konten: `Sebagai institusi pendidikan di bawah naungan Yayasan Wahdah Islamiyah, POLWIM rutin menyelenggarakan kajian Islam bulanan yang wajib diikuti seluruh civitas akademika.\n\nKajian bulan ini mengangkat tema "Etika Profesional dalam Perspektif Islam" yang disampaikan oleh Ustadz Abdurrahman, Lc., M.A. selaku Wakil Direktur III bidang Kemahasiswaan.\n\nKajian membahas prinsip-prinsip kerja profesional menurut ajaran Islam, termasuk amanah, itqan (kesempurnaan), dan ihsan dalam bekerja. Kegiatan ini merupakan bagian dari pembinaan karakter mahasiswa yang menjadi ciri khas pendidikan di POLWIM.`,
    kategori: 'Kemahasiswaan',
    tanggal: '2026-06-20',
    penulis: 'Bidang Kemahasiswaan'
  },
  {
    id: 8,
    judul: 'Laboratorium Jaringan Baru Diresmikan dengan Perangkat Cisco',
    ringkasan: 'POLWIM meresmikan laboratorium jaringan komputer baru yang dilengkapi perangkat Cisco untuk mendukung pembelajaran TRKJ.',
    konten: `Program studi TRKJ kini memiliki laboratorium jaringan komputer baru yang dilengkapi dengan perangkat Cisco terbaru. Lab ini diresmikan oleh Direktur POLWIM dan dihadiri perwakilan dari Cisco Academy.\n\nLaboratorium ini dilengkapi dengan router, switch, access point, dan server yang memungkinkan mahasiswa praktik langsung membangun dan mengelola infrastruktur jaringan skala enterprise.\n\nDengan fasilitas ini, mahasiswa TRKJ dapat mempersiapkan diri untuk ujian sertifikasi Cisco (CCNA dan CCNP) yang menjadi standar kompetensi di industri IT.`,
    kategori: 'Akademik',
    tanggal: '2026-06-15',
    penulis: 'Prodi TRKJ'
  },
  {
    id: 9,
    judul: 'Kegiatan Bakti Sosial Ramadhan oleh Mahasiswa POLWIM',
    ringkasan: 'Mahasiswa POLWIM menggelar rangkaian kegiatan bakti sosial selama bulan Ramadhan di sekitar kampus.',
    konten: `Dalam rangka bulan Ramadhan, mahasiswa POLWIM menggelar rangkaian kegiatan bakti sosial yang meliputi pembagian takjil gratis, santunan anak yatim, dan buka puasa bersama warga sekitar kampus.\n\nKegiatan yang diprakarsai oleh Badan Eksekutif Mahasiswa (BEM) ini diikuti oleh ratusan mahasiswa dari seluruh program studi. Selain bakti sosial, juga diadakan program pesantren kilat dan kajian-kajian keislaman.\n\n"Kegiatan ini adalah wujud pengabdian masyarakat mahasiswa dan bagian dari visi kampus untuk menghasilkan lulusan yang tidak hanya kompeten, tapi juga peduli terhadap sesama," jelas ketua BEM.`,
    kategori: 'Kemahasiswaan',
    tanggal: '2026-06-01',
    penulis: 'BEM POLWIM'
  },
  {
    id: 10,
    judul: 'Seminar Nasional: Digitalisasi Keuangan Publik di Era 5.0',
    ringkasan: 'POLWIM menggelar seminar nasional tentang transformasi digital dalam pengelolaan keuangan sektor publik.',
    konten: `Program studi MKSP menyelenggarakan seminar nasional bertema "Digitalisasi Keuangan Publik di Era Society 5.0" yang menghadirkan pembicara dari Kementerian Keuangan, BPK RI, dan akademisi dari berbagai perguruan tinggi.\n\nSeminar ini membahas tantangan dan peluang penerapan teknologi digital dalam pengelolaan keuangan negara dan daerah, termasuk e-budgeting, e-procurement, dan sistem pelaporan keuangan terintegrasi.\n\nAcara dihadiri oleh lebih dari 300 peserta dari kalangan mahasiswa, dosen, dan praktisi keuangan publik dari berbagai institusi di Sulawesi Selatan.`,
    kategori: 'Akademik',
    tanggal: '2026-05-20',
    penulis: 'Prodi MKSP'
  }
];

// --- Galeri ---
export const galeriAlbum = [
  {
    id: 1,
    judul: 'Wisuda Angkatan ke-5',
    deskripsi: 'Dokumentasi upacara wisuda angkatan ke-5 Politeknik Wahdah Islamiyah Makassar.',
    tanggal: '2026-06-28',
    jumlahFoto: 6,
    photos: [
      { id: 1, caption: 'Prosesi wisuda di aula utama' },
      { id: 2, caption: 'Wisudawan terbaik menerima penghargaan' },
      { id: 3, caption: 'Foto bersama jajaran pimpinan' },
      { id: 4, caption: 'Sesi foto keluarga wisudawan' },
      { id: 5, caption: 'Dekorasi panggung wisuda' },
      { id: 6, caption: 'Pelemparan toga' }
    ]
  },
  {
    id: 2,
    judul: 'Workshop Keamanan Siber',
    deskripsi: 'Workshop keamanan siber bersama BSSN untuk mahasiswa TRKJ.',
    tanggal: '2026-07-15',
    jumlahFoto: 5,
    photos: [
      { id: 1, caption: 'Pembukaan workshop oleh Direktur' },
      { id: 2, caption: 'Sesi hands-on penetration testing' },
      { id: 3, caption: 'Peserta di laboratorium komputer' },
      { id: 4, caption: 'Narasumber dari BSSN' },
      { id: 5, caption: 'Penyerahan sertifikat' }
    ]
  },
  {
    id: 3,
    judul: 'Bakti Sosial Ramadhan',
    deskripsi: 'Rangkaian kegiatan bakti sosial mahasiswa POLWIM selama bulan Ramadhan.',
    tanggal: '2026-06-01',
    jumlahFoto: 5,
    photos: [
      { id: 1, caption: 'Pembagian takjil gratis' },
      { id: 2, caption: 'Santunan anak yatim' },
      { id: 3, caption: 'Buka puasa bersama warga' },
      { id: 4, caption: 'Persiapan paket sembako' },
      { id: 5, caption: 'Foto bersama relawan' }
    ]
  },
  {
    id: 4,
    judul: 'Peresmian Laboratorium Jaringan',
    deskripsi: 'Peresmian laboratorium jaringan komputer baru dengan perangkat Cisco.',
    tanggal: '2026-06-15',
    jumlahFoto: 4,
    photos: [
      { id: 1, caption: 'Pemotongan pita peresmian' },
      { id: 2, caption: 'Tur laboratorium baru' },
      { id: 3, caption: 'Perangkat Cisco terpasang' },
      { id: 4, caption: 'Praktikum pertama di lab baru' }
    ]
  },
  {
    id: 5,
    judul: 'Seminar Nasional Digitalisasi',
    deskripsi: 'Seminar nasional bertema Digitalisasi Keuangan Publik di Era 5.0.',
    tanggal: '2026-05-20',
    jumlahFoto: 4,
    photos: [
      { id: 1, caption: 'Keynote speaker dari Kemenkeu' },
      { id: 2, caption: 'Sesi panel diskusi' },
      { id: 3, caption: 'Peserta seminar' },
      { id: 4, caption: 'Networking session' }
    ]
  }
];

// --- Info PMB ---
export const pmbInfo = {
  tahunAkademik: '2026/2027',
  gelombang: 'Gelombang II',
  periode: '1 Agustus — 30 September 2026',
  jalurPendaftaran: [
    {
      nama: 'Jalur Reguler',
      deskripsi: 'Pendaftaran umum terbuka untuk semua lulusan SMA/SMK/MA sederajat.',
      icon: 'UserPlus'
    },
    {
      nama: 'Jalur Prestasi',
      deskripsi: 'Untuk calon mahasiswa dengan prestasi akademik atau non-akademik yang dibuktikan dengan piagam/sertifikat.',
      icon: 'Award'
    },
    {
      nama: 'Jalur Beasiswa',
      deskripsi: 'Program beasiswa penuh maupun parsial bagi mahasiswa berprestasi dan/atau dari keluarga kurang mampu.',
      icon: 'GraduationCap'
    }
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
    {
      pertanyaan: 'Apakah ada program beasiswa di POLWIM?',
      jawaban: 'Ya, POLWIM menyediakan beberapa jenis beasiswa, termasuk beasiswa prestasi akademik, beasiswa hafidz Al-Quran, dan beasiswa bagi mahasiswa dari keluarga kurang mampu. Informasi detail dapat ditanyakan ke panitia PMB.'
    },
    {
      pertanyaan: 'Bagaimana cara mendaftar?',
      jawaban: 'Pendaftaran dapat dilakukan secara online melalui website PMB atau secara offline dengan datang langsung ke kampus. Lengkapi formulir dan berkas persyaratan, lalu lakukan pembayaran biaya pendaftaran.'
    },
    {
      pertanyaan: 'Apakah lulusan SMK bisa mendaftar?',
      jawaban: 'Tentu. POLWIM menerima lulusan dari semua jenis sekolah menengah: SMA, SMK, MA, dan sederajat. Tidak ada pembatasan jurusan asal.'
    },
    {
      pertanyaan: 'Kapan jadwal tes seleksi?',
      jawaban: 'Jadwal tes seleksi akan diumumkan setelah penutupan pendaftaran setiap gelombang. Informasi jadwal akan disampaikan melalui email, WhatsApp, dan website resmi.'
    },
    {
      pertanyaan: 'Apakah ada asrama mahasiswa?',
      jawaban: 'Saat ini POLWIM belum menyediakan asrama. Namun, kampus dapat membantu mahasiswa dari luar daerah untuk mencari akomodasi di sekitar kampus dengan harga terjangkau.'
    },
    {
      pertanyaan: 'Berapa lama masa studi?',
      jawaban: 'Masa studi untuk program D-III (ALKS dan MKSP) adalah 6 semester (3 tahun), sedangkan program D-IV/Sarjana Terapan (TRKJ) adalah 8 semester (4 tahun).'
    }
  ]
};

// --- Halaman Statis ---
export const halamanStatis = {
  sejarah: `Politeknik Wahdah Islamiyah Makassar (POLWIM) adalah institusi pendidikan tinggi vokasi yang didirikan oleh Yayasan Wahdah Islamiyah, sebuah organisasi Islam yang berpusat di Makassar, Sulawesi Selatan.

Sebagai politeknik yang bernaung di bawah organisasi dakwah terkemuka, POLWIM mengedepankan integrasi antara keilmuan profesional dan nilai-nilai keislaman. Kampus ini hadir untuk menjawab kebutuhan tenaga kerja terampil yang tidak hanya kompeten secara teknis, tetapi juga memiliki karakter dan akhlak mulia berdasarkan ajaran Islam.

Dengan status sebagai perguruan tinggi swasta, POLWIM berkomitmen untuk terus berkembang dan berkontribusi dalam mencerdaskan kehidupan bangsa melalui pendidikan vokasi yang berkualitas.`,

  visi: 'Menjadi politeknik unggulan yang menghasilkan lulusan profesional, kompeten, dan berakhlak mulia berdasarkan nilai-nilai Islam.',

  misi: [
    'Menyelenggarakan pendidikan vokasi yang berkualitas dan relevan dengan kebutuhan industri serta perkembangan teknologi.',
    'Melaksanakan penelitian terapan yang memberikan kontribusi nyata bagi masyarakat dan dunia industri.',
    'Menyelenggarakan pengabdian kepada masyarakat sebagai wujud tanggung jawab sosial institusi.',
    'Membina karakter mahasiswa yang berakhlak mulia, profesional, dan memiliki integritas berdasarkan nilai-nilai Islam.',
    'Menjalin kerja sama strategis dengan industri, pemerintah, dan institusi pendidikan dalam dan luar negeri.'
  ],

  tujuan: [
    'Menghasilkan lulusan yang kompeten, terampil, dan siap bersaing di dunia kerja nasional maupun internasional.',
    'Membentuk karakter lulusan yang Islami, berintegritas, dan memiliki kepedulian sosial yang tinggi.',
    'Menghasilkan penelitian terapan yang bermanfaat dan dapat diimplementasikan untuk kemajuan masyarakat.',
    'Membangun jaringan kerja sama yang kuat dengan dunia industri dan institusi pemerintah untuk mendukung pengembangan kompetensi mahasiswa.'
  ]
};

// --- Kontak ---
export const kontakInfo = {
  alamat: 'Jl. Antang Raya No. 48, Kelurahan Manggala, Kecamatan Manggala, Kota Makassar, Sulawesi Selatan 90234',
  telepon: '(0411) 881234',
  whatsapp: '+62 852-4567-8901',
  email: 'info@polwim.ac.id',
  website: 'https://polwim.ac.id',
  jamKerja: 'Senin — Jumat: 08:00 — 16:00 WITA',
  sosialMedia: {
    instagram: 'https://instagram.com/polwim_official',
    facebook: 'https://facebook.com/polwimmakassar',
    youtube: 'https://youtube.com/@polwim',
    tiktok: 'https://tiktok.com/@polwim'
  },
  sistemEksternal: [
    { nama: 'SIAKAD', url: '#', deskripsi: 'Sistem Informasi Akademik' },
    { nama: 'E-Learning', url: '#', deskripsi: 'Platform Pembelajaran Daring' },
    { nama: 'Perpustakaan', url: '#', deskripsi: 'Perpustakaan Digital' },
    { nama: 'Jurnal Ilmiah', url: '#', deskripsi: 'Portal Jurnal Ilmiah' },
    { nama: 'PMB Online', url: '#', deskripsi: 'Pendaftaran Mahasiswa Baru' }
  ],
  koordinat: { lat: -5.177, lng: 119.487 }
};

// --- Statistik Kampus ---
export const statistikKampus = {
  programStudi: 3,
  dosen: 21,
  mahasiswaAktif: 295,
  lulusan: 420,
  akreditasi: 'Baik',
  tahunBerdiri: 2019
};

// --- Kategori Berita ---
export const kategoriBerita = ['Semua', 'Akademik', 'Kemahasiswaan', 'Pengumuman'];
