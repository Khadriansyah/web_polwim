import {
  GraduationCap, Monitor, Calculator, Building2,
  ArrowRight, Users, BookOpen, Award, TrendingUp,
  Star, ChevronRight, Calendar, Sparkles, ExternalLink
} from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { programStudi as mockProdi, beritaList as mockBerita, statistikKampus as mockStats, galeriAlbum as mockGaleri } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'

export default function BerandaPage({ onNavigate }) {
  const {
    programStudi = mockProdi,
    beritaList = mockBerita,
    statistikKampus = mockStats,
    galeriAlbum = mockGaleri
  } = useAdminData()

  const latestNews = beritaList.slice(0, 3)
  const icons = { Monitor, Calculator, Building2 }
  const defaultIcons = { TRKJ: Monitor, ALKS: Calculator, MKSP: Building2 }
  const defaultColors = { TRKJ: '#3b82f6', ALKS: '#10b981', MKSP: '#f59e0b', DEFAULT: '#3b82f6' }

  return (
    <div className="beranda">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orbs">
            <div className="hero-orb hero-orb-1"></div>
            <div className="hero-orb hero-orb-2"></div>
            <div className="hero-orb hero-orb-3"></div>
          </div>
          <div className="hero-grid-pattern"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <div className="hero-badge animate-fade-in-up">
              <Sparkles size={14} />
              Pendaftaran Mahasiswa Baru 2026/2027 Dibuka!
            </div>
            <h1 className="hero-title animate-fade-in-up delay-1">
              Politeknik<br />
              <span className="hero-title-accent">Wahdah Islamiyah</span><br />
              Makassar
            </h1>
            <p className="hero-subtitle animate-fade-in-up delay-2">
              Mencetak lulusan profesional, kompeten, dan berakhlak mulia melalui pendidikan vokasi berkualitas berdasarkan nilai-nilai Islam.
            </p>
            <div className="hero-actions animate-fade-in-up delay-3">
              <a href="https://pmb.uwais.ac.id" target="_blank" rel="noopener noreferrer" className="btn btn-white btn-lg">
                <GraduationCap size={20} />
                Daftar PMB
                <ExternalLink size={18} />
              </a>
              <button className="btn btn-outline btn-lg hero-btn-outline" onClick={() => onNavigate('tentang-kami')}>
                Tentang Kami
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Stats */}
      <section className="section-sm stats-section">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: statistikKampus.programStudi, label: 'Program Studi', icon: BookOpen },
              { value: statistikKampus.dosen, label: 'Dosen Profesional', icon: Users },
              { value: statistikKampus.mahasiswaAktif, label: 'Mahasiswa Aktif', icon: GraduationCap },
              { value: statistikKampus.lulusan, label: 'Total Alumni', icon: TrendingUp }
            ].map((stat, i) => (
              <div key={i} className={`stat-card animate-fade-in-up delay-${i + 1}`}>
                <div className="stat-icon">
                  <stat.icon size={24} />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Studi */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            title="Program Studi Unggulan"
            subtitle="Tiga program studi terakreditasi siap mencetak tenaga profesional masa depan"
          />
          <div className="grid grid-3 prodi-grid">
            {programStudi.map((prodi, i) => {
              const Icon = icons[prodi.icon] || defaultIcons[prodi.kode] || BookOpen
              const prodiColor = prodi.color || defaultColors[prodi.kode] || defaultColors.DEFAULT
              return (
                <div key={prodi.id} className={`prodi-card animate-fade-in-up delay-${i + 1}`} onClick={() => onNavigate('prodi')}>
                  <div className="prodi-card-header" style={{ background: `linear-gradient(135deg, ${prodiColor}22, ${prodiColor}08)` }}>
                    <div className="prodi-card-icon" style={{ background: prodiColor, color: 'white' }}>
                      <Icon size={28} />
                    </div>
                    <span className="badge" style={{ background: `${prodiColor}18`, color: prodiColor }}>{prodi.jenjang}</span>
                  </div>
                  <div className="prodi-card-body">
                    <span className="prodi-card-kode">{prodi.kode}</span>
                    <h3 className="prodi-card-nama">{prodi.nama}</h3>
                    <p className="prodi-card-desc">{prodi.deskripsi.substring(0, 120)}...</p>
                    <div className="prodi-card-meta">
                      <span><Users size={14} /> {prodi.jumlahDosen} Dosen</span>
                      <span><GraduationCap size={14} /> {prodi.jumlahMahasiswa} Mahasiswa</span>
                    </div>
                    <button className="prodi-card-link">
                      Lihat Detail <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Berita & Pengumuman Terbaru"
            subtitle="Ikuti perkembangan terkini dari Politeknik Wahdah Islamiyah Makassar"
          />
          <div className="grid grid-3 news-grid">
            {latestNews.map((item, i) => (
              <div key={item.id} className={`news-card animate-fade-in-up delay-${i + 1}`} onClick={() => onNavigate('berita', { beritaId: item.id })}>
                {item.gambar ? (
                  <img src={item.gambar} alt={item.judul} className="news-card-image" style={{ width: '100%', objectFit: 'cover' }} />
                ) : (
                  <div className="news-card-image img-placeholder">
                    <span>{item.kategori}</span>
                  </div>
                )}
                <div className="news-card-body">
                  <div className="news-card-meta">
                    <span className="badge badge-teal">{item.kategori}</span>
                    <span className="news-card-date">
                      <Calendar size={12} />
                      {new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="news-card-title">{item.judul}</h3>
                  <p className="news-card-desc">{item.ringkasan}</p>
                  <button className="news-card-link">
                    Baca Selengkapnya <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--space-10)' }}>
            <button className="btn btn-outline btn-lg" onClick={() => onNavigate('berita')}>
              Lihat Semua Berita <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA PMB */}
      <section className="pmb-cta section-teal section">
        <div className="pmb-cta-bg">
          <div className="pmb-cta-orb pmb-cta-orb-1"></div>
          <div className="pmb-cta-orb pmb-cta-orb-2"></div>
        </div>
        <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
          <SectionTitle
            title="Raih Masa Depanmu di POLTEKWIM"
            subtitle="Pendaftaran Mahasiswa Baru Gelombang II Tahun Akademik 2026/2027 telah dibuka. Jangan lewatkan kesempatan ini!"
            light
          />
          <div className="flex-center gap-4" style={{ flexWrap: 'wrap' }}>
            <a href="https://pmb.uwais.ac.id" target="_blank" rel="noopener noreferrer" className="btn btn-white btn-lg">
              <GraduationCap size={20} />
              Daftar PMB Sekarang
              <ExternalLink size={18} />
            </a>
            <button className="btn btn-lg pmb-cta-btn" onClick={() => onNavigate('prodi')}>
              Lihat Program Studi <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Galeri Preview */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Galeri Kegiatan"
            subtitle="Dokumentasi berbagai kegiatan akademik dan kemahasiswaan"
          />
          <div className="galeri-preview-grid">
            {galeriAlbum.slice(0, 4).map((album, i) => (
              <div key={album.id} className={`galeri-preview-card animate-fade-in-up delay-${i + 1}`} onClick={() => onNavigate('galeri')}>
                <div className="img-placeholder img-placeholder-dark" style={{ height: i === 0 ? '100%' : '200px', minHeight: '200px' }}>
                  <span>{album.judul}</span>
                </div>
                <div className="galeri-preview-overlay">
                  <h4>{album.judul}</h4>
                  <span>{album.jumlahFoto} Foto</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--space-10)' }}>
            <button className="btn btn-outline btn-lg" onClick={() => onNavigate('galeri')}>
              Lihat Semua Galeri <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: linear-gradient(135deg, var(--teal-950) 0%, var(--teal-900) 40%, var(--teal-800) 100%);
        }

        .hero-bg {
          position: absolute;
          inset: 0;
        }

        .hero-orbs .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
        }

        .hero-orb-1 {
          width: 500px; height: 500px;
          background: var(--teal-500);
          top: -10%; right: -5%;
        }

        .hero-orb-2 {
          width: 300px; height: 300px;
          background: var(--teal-400);
          bottom: 10%; left: 10%;
        }

        .hero-orb-3 {
          width: 200px; height: 200px;
          background: var(--teal-300);
          top: 40%; right: 30%;
        }

        .hero-grid-pattern {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding-top: calc(var(--navbar-height) + var(--space-12));
          padding-bottom: var(--space-12);
        }

        .hero-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          color: var(--teal-200);
          font-size: var(--font-size-sm);
          font-weight: 500;
          margin-bottom: var(--space-6);
          backdrop-filter: blur(8px);
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-bottom: var(--space-6);
        }

        .hero-title-accent {
          background: linear-gradient(135deg, var(--teal-300), var(--teal-200));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: var(--font-size-lg);
          color: var(--teal-200);
          line-height: 1.7;
          margin-bottom: var(--space-8);
          max-width: 500px;
        }

        .hero-actions {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
          justify-content: center;
        }

        .hero-btn-outline {
          border-color: rgba(255,255,255,0.3);
          color: white;
        }

        .hero-btn-outline:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.5);
          color: white;
        }

        /* Hero Visual */
        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 380px;
        }

        .hero-card-main {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: var(--radius-2xl);
          padding: var(--space-10);
          text-align: center;
          min-width: 240px;
        }

        .hero-card-icon {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-xl);
          background: linear-gradient(135deg, var(--teal-500), var(--teal-400));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin: 0 auto var(--space-4);
        }

        .hero-card-stat {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          color: white;
          line-height: 1;
          margin-bottom: var(--space-2);
        }

        .hero-card-label {
          font-size: var(--font-size-sm);
          color: var(--teal-300);
          font-weight: 500;
        }

        .hero-card-float {
          position: absolute;
          display: flex;
          align-items: center;
          gap: var(--space-2);
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: var(--radius-xl);
          padding: var(--space-3) var(--space-5);
          color: white;
          font-size: var(--font-size-sm);
          font-weight: 600;
          white-space: nowrap;
        }

        .hero-card-float-1 {
          top: 10%;
          right: -10%;
        }

        .hero-card-float-2 {
          bottom: 15%;
          left: -5%;
        }

        /* Stats */
        .stats-section {
          background: white;
          position: relative;
          z-index: 3;
          margin-top: -40px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-6);
        }

        .stat-card {
          text-align: center;
          padding: var(--space-8) var(--space-4);
          border-radius: var(--radius-xl);
          background: white;
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-xl);
          border-color: var(--teal-200);
        }

        .stat-icon {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-lg);
          background: var(--teal-50);
          color: var(--teal-600);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-4);
        }

        .stat-value {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--gray-900);
          margin-bottom: var(--space-1);
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          font-weight: 500;
        }

        /* Prodi Cards */
        .prodi-card {
          background: white;
          border-radius: var(--radius-xl);
          overflow: hidden;
          border: 1px solid var(--gray-100);
          transition: all var(--transition-base);
          cursor: pointer;
        }

        .prodi-card:hover {
          box-shadow: var(--shadow-xl);
          transform: translateY(-6px);
          border-color: var(--teal-200);
        }

        .prodi-card-header {
          padding: var(--space-6);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .prodi-card-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .prodi-card-body {
          padding: 0 var(--space-6) var(--space-6);
        }

        .prodi-card-kode {
          font-size: var(--font-size-xs);
          font-weight: 700;
          color: var(--teal-600);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .prodi-card-nama {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin: var(--space-2) 0 var(--space-3);
          line-height: 1.3;
        }

        .prodi-card-desc {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.6;
          margin-bottom: var(--space-4);
        }

        .prodi-card-meta {
          display: flex;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .prodi-card-meta span {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--gray-500);
          font-weight: 500;
        }

        .prodi-card-link {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--teal-600);
          transition: all var(--transition-fast);
        }

        .prodi-card-link:hover {
          gap: var(--space-2);
        }

        /* News Cards */
        .news-card {
          background: white;
          border-radius: var(--radius-xl);
          overflow: hidden;
          border: 1px solid var(--gray-100);
          transition: all var(--transition-base);
          cursor: pointer;
        }

        .news-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
          border-color: var(--teal-200);
        }

        .news-card-image {
          height: 200px;
        }

        .news-card-body {
          padding: var(--space-5);
        }

        .news-card-meta {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-3);
        }

        .news-card-date {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--gray-400);
          font-weight: 500;
        }

        .news-card-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin-bottom: var(--space-2);
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .news-card-desc {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.6;
          margin-bottom: var(--space-4);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .news-card-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--teal-600);
          transition: all var(--transition-fast);
        }

        .news-card-link:hover {
          gap: var(--space-3);
        }

        /* PMB CTA */
        .pmb-cta {
          position: relative;
          overflow: hidden;
        }

        .pmb-cta-bg {
          position: absolute;
          inset: 0;
        }

        .pmb-cta-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.2;
        }

        .pmb-cta-orb-1 {
          width: 400px; height: 400px;
          background: var(--teal-400);
          top: -20%; right: -10%;
        }

        .pmb-cta-orb-2 {
          width: 300px; height: 300px;
          background: var(--teal-300);
          bottom: -20%; left: 10%;
        }

        .pmb-cta-btn {
          border: 2px solid rgba(255,255,255,0.3);
          color: white;
        }

        .pmb-cta-btn:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.5);
        }

        /* Galeri Preview */
        .galeri-preview-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          grid-template-rows: auto auto;
          gap: var(--space-4);
        }

        .galeri-preview-card:first-child {
          grid-row: 1 / 3;
        }

        .galeri-preview-card {
          position: relative;
          border-radius: var(--radius-xl);
          overflow: hidden;
          cursor: pointer;
        }

        .galeri-preview-card:hover .galeri-preview-overlay {
          opacity: 1;
        }

        .galeri-preview-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.7) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: var(--space-5);
          opacity: 0.7;
          transition: opacity var(--transition-base);
        }

        .galeri-preview-overlay h4 {
          color: white;
          font-size: var(--font-size-base);
          font-weight: 600;
          margin-bottom: var(--space-1);
        }

        .galeri-preview-overlay span {
          font-size: var(--font-size-sm);
          color: var(--teal-200);
        }

        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-title { font-size: 2.8rem; }
          .hero-subtitle { margin: 0 auto var(--space-8); }
          .hero-actions { justify-content: center; }
          .hero-visual { display: none; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .galeri-preview-grid { grid-template-columns: 1fr 1fr; }
          .galeri-preview-card:first-child { grid-row: auto; }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2.2rem; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-3); }
          .stat-card { padding: var(--space-5) var(--space-3); }
          .stat-value { font-size: var(--font-size-2xl); }
        }

        @media (max-width: 480px) {
          .hero { min-height: auto; padding: var(--space-20) 0 var(--space-12); }
          .hero-title { font-size: 1.8rem; }
          .hero-actions { flex-direction: column; width: 100%; }
          .hero-actions .btn { width: 100%; }
          .galeri-preview-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
