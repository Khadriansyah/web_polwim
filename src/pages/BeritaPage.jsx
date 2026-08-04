import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { beritaList as mockBerita, kategoriBerita } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { Search, Calendar, ArrowLeft, ArrowRight, User, ChevronLeft, ChevronRight, Clock } from 'lucide-react'

const ITEMS_PER_PAGE = 6

export default function BeritaPage() {
  const { beritaList = mockBerita } = useAdminData()
  const [selectedKategori, setSelectedKategori] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedBerita, setSelectedBerita] = useState(null)

  const filtered = beritaList.filter(b => {
    const matchKategori = selectedKategori === 'Semua' || b.kategori === selectedKategori
    const matchSearch = b.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.ringkasan.toLowerCase().includes(searchQuery.toLowerCase())
    return matchKategori && matchSearch
  })

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const formatDate = (date) => new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

  // Detail View
  if (selectedBerita) {
    const berita = beritaList.find(b => b.id === selectedBerita)
    const currentIndex = beritaList.findIndex(b => b.id === selectedBerita)
    const prevBerita = currentIndex > 0 ? beritaList[currentIndex - 1] : null
    const nextBerita = currentIndex < beritaList.length - 1 ? beritaList[currentIndex + 1] : null

    return (
      <div className="berita-detail">
        <HeroSection title={berita.kategori} subtitle={formatDate(berita.tanggal)} compact />
        <section className="section">
          <div className="container">
            <button className="btn btn-outline btn-sm" style={{ marginBottom: 'var(--space-6)' }} onClick={() => setSelectedBerita(null)}>
              <ArrowLeft size={16} /> Kembali ke Berita
            </button>
            <article className="berita-article animate-fade-in-up">
              {berita.gambar ? (
                <img src={berita.gambar} alt={berita.judul} style={{ width: '100%', height: 360, objectFit: 'cover', borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-8)' }} />
              ) : (
                <div className="berita-article-image img-placeholder img-placeholder-dark" style={{ height: 360, borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-8)' }}>
                  <span>{berita.kategori}</span>
                </div>
              )}
              <div className="berita-article-meta">
                <span className="badge badge-teal">{berita.kategori}</span>
                <span className="berita-meta-item"><Calendar size={14} /> {formatDate(berita.tanggal)}</span>
                <span className="berita-meta-item"><User size={14} /> {berita.penulis}</span>
              </div>
              <h1 className="berita-article-title">{berita.judul}</h1>
              <div className="berita-article-content" style={{ whiteSpace: 'pre-line' }}>
                {(berita.konten || berita.ringkasan || '').split(/\n\s*\n/).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>

            <div className="berita-nav">
              {prevBerita ? (
                <button className="berita-nav-btn" onClick={() => { setSelectedBerita(prevBerita.id); window.scrollTo(0, 0) }}>
                  <ChevronLeft size={18} />
                  <div>
                    <span className="berita-nav-label">Sebelumnya</span>
                    <span className="berita-nav-title">{prevBerita.judul}</span>
                  </div>
                </button>
              ) : <div />}
              {nextBerita ? (
                <button className="berita-nav-btn berita-nav-next" onClick={() => { setSelectedBerita(nextBerita.id); window.scrollTo(0, 0) }}>
                  <div>
                    <span className="berita-nav-label">Selanjutnya</span>
                    <span className="berita-nav-title">{nextBerita.judul}</span>
                  </div>
                  <ChevronRight size={18} />
                </button>
              ) : <div />}
            </div>
          </div>
        </section>

        <style>{`
          .berita-article {
            max-width: 800px;
            margin: 0 auto;
          }
          .berita-article-meta {
            display: flex;
            align-items: center;
            gap: var(--space-4);
            margin-bottom: var(--space-4);
            flex-wrap: wrap;
          }
          .berita-meta-item {
            display: flex;
            align-items: center;
            gap: var(--space-1);
            font-size: var(--font-size-sm);
            color: var(--gray-500);
          }
          .berita-article-title {
            font-size: var(--font-size-3xl);
            font-weight: 800;
            line-height: 1.3;
            margin-bottom: var(--space-8);
            letter-spacing: -0.02em;
          }
          .berita-article-content {
            white-space: pre-line;
          }
          .berita-article-content p {
            font-size: 1.0625rem;
            color: var(--gray-700);
            line-height: 1.85;
            margin-bottom: var(--space-6);
          }
          .berita-nav {
            display: flex;
            justify-content: space-between;
            gap: var(--space-4);
            margin-top: var(--space-12);
            padding-top: var(--space-8);
            border-top: 1px solid var(--gray-100);
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
          }
          .berita-nav-btn {
            display: flex;
            align-items: center;
            gap: var(--space-3);
            padding: var(--space-4);
            border-radius: var(--radius-lg);
            border: 1px solid var(--gray-100);
            transition: all var(--transition-base);
            text-align: left;
            max-width: 48%;
            background: white;
          }
          .berita-nav-btn:hover {
            border-color: var(--teal-300);
            box-shadow: var(--shadow-md);
          }
          .berita-nav-next { text-align: right; }
          .berita-nav-label {
            font-size: var(--font-size-xs);
            color: var(--teal-500);
            font-weight: 600;
            display: block;
            margin-bottom: 2px;
          }
          .berita-nav-title {
            font-size: var(--font-size-sm);
            font-weight: 600;
            color: var(--gray-700);
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .berita-nav-btn svg {
            color: var(--teal-500);
            flex-shrink: 0;
          }
        `}</style>
      </div>
    )
  }

  // List View
  return (
    <div className="berita-page">
      <HeroSection
        title="Berita & Pengumuman"
        subtitle="Informasi terkini dari Politeknik Wahdah Islamiyah Makassar"
      />

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div className="berita-filters animate-fade-in-up">
            <div className="tab-filters">
              {kategoriBerita.map(kat => (
                <button
                  key={kat}
                  className={`tab-filter ${selectedKategori === kat ? 'active' : ''}`}
                  onClick={() => { setSelectedKategori(kat); setCurrentPage(1) }}
                >
                  {kat}
                </button>
              ))}
            </div>
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1) }}
              />
            </div>
          </div>

          <p className="text-sm text-light" style={{ marginBottom: 'var(--space-6)' }}>
            {filtered.length} berita ditemukan
          </p>

          {/* Grid */}
          <div className="berita-grid">
            {paginated.map((item, i) => (
              <div key={item.id} className={`berita-card animate-fade-in-up delay-${(i % 3) + 1}`} onClick={() => { setSelectedBerita(item.id); window.scrollTo(0, 0) }}>
                {item.gambar ? (
                  <img src={item.gambar} alt={item.judul} className="berita-card-image" style={{ width: '100%', objectFit: 'cover' }} />
                ) : (
                  <div className="berita-card-image img-placeholder">
                    <span>{item.kategori}</span>
                  </div>
                )}
                <div className="berita-card-body">
                  <div className="berita-card-top">
                    <span className="badge badge-teal">{item.kategori}</span>
                    <span className="berita-card-date">
                      <Calendar size={12} />
                      {new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="berita-card-title">{item.judul}</h3>
                  <p className="berita-card-desc">{item.ringkasan}</p>
                  <span className="berita-card-link">
                    Baca Selengkapnya <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center" style={{ padding: 'var(--space-16) 0' }}>
              <p className="text-light">Tidak ada berita yang sesuai dengan pencarian.</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="pagination-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .berita-filters {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: var(--space-4);
          flex-wrap: wrap;
          margin-bottom: var(--space-4);
        }

        .berita-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        .berita-card {
          background: white;
          border-radius: var(--radius-xl);
          overflow: hidden;
          border: 1px solid var(--gray-100);
          transition: all var(--transition-base);
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .berita-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
          border-color: var(--teal-200);
        }

        .berita-card-image {
          height: 200px;
        }

        .berita-card-body {
          padding: var(--space-5);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .berita-card-top {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-3);
        }

        .berita-card-date {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--font-size-xs);
          color: var(--gray-400);
        }

        .berita-card-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin-bottom: var(--space-2);
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .berita-card-desc {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.6;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: var(--space-4);
        }

        .berita-card-link {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--teal-600);
          transition: all var(--transition-fast);
        }

        .berita-card:hover .berita-card-link {
          gap: var(--space-3);
        }

        @media (max-width: 1024px) {
          .berita-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .berita-grid { grid-template-columns: 1fr; }
          .berita-filters { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}
