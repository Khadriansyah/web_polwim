import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { dosenList as mockDosen, programStudi as mockProdi } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { Search, User, Mail, BookOpen, X, ChevronDown } from 'lucide-react'

export default function DosenPage() {
  const { dosenList = mockDosen, programStudi = mockProdi } = useAdminData()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterProdi, setFilterProdi] = useState('Semua')
  const [selectedDosen, setSelectedDosen] = useState(null)

  const prodiFilters = ['Semua', ...programStudi.map(p => p.kode)]

  const filteredDosen = dosenList.filter(d => {
    const matchSearch = d.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.jabatan.toLowerCase().includes(searchQuery.toLowerCase())
    const matchProdi = filterProdi === 'Semua' || d.prodi === filterProdi
    return matchSearch && matchProdi
  })

  return (
    <div className="dosen-page">
      <HeroSection
        title="Direktori Dosen & Staff"
        subtitle="Kenali para pengajar profesional di Politeknik Wahdah Islamiyah Makassar"
      />

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div className="dosen-filters animate-fade-in-up">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Cari nama dosen atau jabatan..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="tab-filters">
              {prodiFilters.map(filter => (
                <button
                  key={filter}
                  className={`tab-filter ${filterProdi === filter ? 'active' : ''}`}
                  onClick={() => setFilterProdi(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <p className="dosen-count text-light text-sm" style={{ marginBottom: 'var(--space-6)' }}>
            Menampilkan {filteredDosen.length} dosen
          </p>

          {/* Grid */}
          <div className="dosen-grid">
            {filteredDosen.map((dosen, i) => (
              <div
                key={dosen.id}
                className={`dosen-card animate-fade-in-up delay-${(i % 4) + 1}`}
                onClick={() => setSelectedDosen(dosen)}
              >
                <div className="dosen-card-avatar">
                  <User size={32} />
                </div>
                <h3 className="dosen-card-name">{dosen.nama}</h3>
                <p className="dosen-card-gelar">{dosen.gelar}</p>
                <span className="badge badge-teal">{dosen.prodi}</span>
                <p className="dosen-card-jabatan">{dosen.jabatan}</p>
                <div className="dosen-card-keahlian">
                  {dosen.bidangKeahlian.slice(0, 2).map((bk, j) => (
                    <span key={j} className="dosen-card-tag">{bk}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredDosen.length === 0 && (
            <div className="dosen-empty text-center" style={{ padding: 'var(--space-16) 0' }}>
              <User size={48} style={{ color: 'var(--gray-300)', marginBottom: 'var(--space-4)' }} />
              <p className="text-light">Tidak ada dosen yang sesuai dengan pencarian.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal Detail */}
      {selectedDosen && (
        <div className="dosen-modal-overlay" onClick={() => setSelectedDosen(null)}>
          <div className="dosen-modal animate-scale-in" onClick={e => e.stopPropagation()}>
            <button className="dosen-modal-close" onClick={() => setSelectedDosen(null)}>
              <X size={20} />
            </button>
            <div className="dosen-modal-header">
              <div className="dosen-modal-avatar">
                <User size={40} />
              </div>
              <div>
                <h2>{selectedDosen.nama}</h2>
                <p className="text-light">{selectedDosen.gelar}</p>
              </div>
            </div>
            <div className="dosen-modal-body">
              <div className="dosen-modal-info">
                <div className="dosen-modal-info-item">
                  <BookOpen size={16} />
                  <span><strong>Program Studi:</strong> {programStudi.find(p => p.kode === selectedDosen.prodi)?.nama || selectedDosen.prodi}</span>
                </div>
                <div className="dosen-modal-info-item">
                  <User size={16} />
                  <span><strong>Jabatan:</strong> {selectedDosen.jabatan}</span>
                </div>
                <div className="dosen-modal-info-item">
                  <Mail size={16} />
                  <span><strong>Email:</strong> {selectedDosen.email}</span>
                </div>
              </div>
              <div className="dosen-modal-section">
                <h4>Biografi Singkat</h4>
                <p>{selectedDosen.bio}</p>
              </div>
              <div className="dosen-modal-section">
                <h4>Bidang Keahlian</h4>
                <div className="dosen-modal-tags">
                  {selectedDosen.bidangKeahlian.map((bk, i) => (
                    <span key={i} className="badge badge-teal">{bk}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .dosen-filters {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .dosen-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-5);
        }

        .dosen-card {
          text-align: center;
          padding: var(--space-6) var(--space-4);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          cursor: pointer;
        }

        .dosen-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
          border-color: var(--teal-200);
        }

        .dosen-card-avatar {
          width: 72px;
          height: 72px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--teal-100), var(--teal-50));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal-600);
          margin: 0 auto var(--space-3);
          border: 3px solid var(--teal-200);
        }

        .dosen-card-name {
          font-size: var(--font-size-base);
          font-weight: 700;
          margin-bottom: var(--space-1);
        }

        .dosen-card-gelar {
          font-size: var(--font-size-xs);
          color: var(--gray-400);
          margin-bottom: var(--space-2);
        }

        .dosen-card-jabatan {
          font-size: var(--font-size-xs);
          color: var(--gray-500);
          font-weight: 500;
          margin-top: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .dosen-card-keahlian {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-1);
          justify-content: center;
        }

        .dosen-card-tag {
          font-size: 0.65rem;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--gray-100);
          color: var(--gray-600);
          font-weight: 500;
        }

        /* Modal */
        .dosen-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-4);
          animation: fadeIn 0.2s ease;
        }

        .dosen-modal {
          background: white;
          border-radius: var(--radius-2xl);
          max-width: 560px;
          width: 100%;
          max-height: 85vh;
          overflow-y: auto;
          position: relative;
          box-shadow: var(--shadow-xl);
        }

        .dosen-modal-close {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-full);
          color: var(--gray-500);
          transition: all var(--transition-fast);
          z-index: 2;
        }

        .dosen-modal-close:hover {
          background: var(--gray-100);
          color: var(--gray-700);
        }

        .dosen-modal-header {
          display: flex;
          align-items: center;
          gap: var(--space-5);
          padding: var(--space-8) var(--space-8) var(--space-4);
        }

        .dosen-modal-avatar {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--teal-100), var(--teal-50));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal-600);
          border: 3px solid var(--teal-200);
          flex-shrink: 0;
        }

        .dosen-modal-header h2 {
          font-size: var(--font-size-xl);
          margin-bottom: var(--space-1);
        }

        .dosen-modal-body {
          padding: 0 var(--space-8) var(--space-8);
        }

        .dosen-modal-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          padding: var(--space-4);
          background: var(--gray-50);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-6);
        }

        .dosen-modal-info-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--font-size-sm);
          color: var(--gray-600);
        }

        .dosen-modal-info-item svg {
          color: var(--teal-500);
          flex-shrink: 0;
        }

        .dosen-modal-section {
          margin-bottom: var(--space-5);
        }

        .dosen-modal-section h4 {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: var(--gray-800);
          margin-bottom: var(--space-3);
        }

        .dosen-modal-section p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          line-height: 1.7;
        }

        .dosen-modal-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        @media (max-width: 1024px) {
          .dosen-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 768px) {
          .dosen-grid { grid-template-columns: repeat(2, 1fr); }
          .dosen-modal-header { flex-direction: column; text-align: center; }
        }

        @media (max-width: 480px) {
          .dosen-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
