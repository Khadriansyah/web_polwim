import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { programStudi as mockProdi } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { Monitor, Calculator, Building2, Users, GraduationCap, Award, ChevronRight, ArrowLeft, CheckCircle2 } from 'lucide-react'

const icons = { Monitor, Calculator, Building2 }
const defaultIcons = { TRKJ: Monitor, ALKS: Calculator, MKSP: Building2 }
const defaultColors = { TRKJ: '#3b82f6', ALKS: '#10b981', MKSP: '#f59e0b', DEFAULT: '#3b82f6' }

export default function ProdiPage() {
  const { programStudi = mockProdi } = useAdminData()
  const [selectedProdi, setSelectedProdi] = useState(null)

  if (selectedProdi) {
    const prodi = programStudi.find(p => p.id === selectedProdi)
    const Icon = icons[prodi.icon] || defaultIcons[prodi.kode] || Monitor
    const prodiColor = prodi.color || defaultColors[prodi.kode] || defaultColors.DEFAULT

    return (
      <div className="prodi-detail">
        <HeroSection title={prodi.nama} subtitle={prodi.kode + ' — ' + prodi.jenjang} />

        <section className="section">
          <div className="container">
            <button className="btn btn-outline btn-sm" style={{ marginBottom: 'var(--space-8)' }} onClick={() => setSelectedProdi(null)}>
              <ArrowLeft size={16} /> Kembali ke Daftar Prodi
            </button>

            <div className="prodi-detail-grid">
              <div className="prodi-detail-main animate-fade-in-up">
                <div className="prodi-detail-header">
                  <div className="prodi-detail-icon" style={{ background: prodiColor }}>
                    <Icon size={32} color="white" />
                  </div>
                  <div>
                    <h2>{prodi.nama}</h2>
                    <p className="text-light">{prodi.kode} • {prodi.jenjang}</p>
                  </div>
                </div>

                <div className="prodi-detail-section">
                  <h3>Deskripsi Program Studi</h3>
                  <p>{prodi.deskripsi}</p>
                </div>

                <div className="prodi-detail-section">
                  <h3>Profil Lulusan</h3>
                  <ul className="prodi-profil-list">
                    {prodi.profilLulusan.map((profil, i) => (
                      <li key={i}>
                        <CheckCircle2 size={18} />
                        <span>{profil}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="prodi-detail-sidebar animate-fade-in-up delay-2">
                <div className="prodi-info-card">
                  <h4>Informasi Program Studi</h4>
                  <div className="prodi-info-list">
                    <div className="prodi-info-item">
                      <span className="prodi-info-label">Jenjang</span>
                      <span className="prodi-info-value">{prodi.jenjang}</span>
                    </div>
                    <div className="prodi-info-item">
                      <span className="prodi-info-label">Akreditasi</span>
                      <span className="badge badge-teal">{prodi.akreditasi}</span>
                    </div>
                    <div className="prodi-info-item">
                      <span className="prodi-info-label">Jumlah Dosen</span>
                      <span className="prodi-info-value">{prodi.jumlahDosen} Orang</span>
                    </div>
                    <div className="prodi-info-item">
                      <span className="prodi-info-label">Mahasiswa Aktif</span>
                      <span className="prodi-info-value">{prodi.jumlahMahasiswa} Orang</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <style>{`
          .prodi-detail-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: var(--space-8);
            align-items: start;
          }

          .prodi-detail-header {
            display: flex;
            gap: var(--space-5);
            align-items: center;
            margin-bottom: var(--space-8);
            padding-bottom: var(--space-6);
            border-bottom: 1px solid var(--gray-100);
          }

          .prodi-detail-icon {
            width: 64px;
            height: 64px;
            border-radius: var(--radius-xl);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }

          .prodi-detail-header h2 {
            font-size: var(--font-size-xl);
            margin-bottom: var(--space-1);
          }

          .prodi-detail-section {
            margin-bottom: var(--space-8);
          }

          .prodi-detail-section h3 {
            font-size: var(--font-size-lg);
            margin-bottom: var(--space-4);
            color: var(--gray-800);
          }

          .prodi-detail-section p {
            color: var(--gray-600);
            line-height: 1.8;
          }

          .prodi-profil-list {
            display: flex;
            flex-direction: column;
            gap: var(--space-3);
          }

          .prodi-profil-list li {
            display: flex;
            align-items: center;
            gap: var(--space-3);
            padding: var(--space-3) var(--space-4);
            background: var(--teal-50);
            border-radius: var(--radius-lg);
            color: var(--gray-700);
            font-weight: 500;
          }

          .prodi-profil-list li svg {
            color: var(--teal-500);
            flex-shrink: 0;
          }

          .prodi-info-card {
            background: white;
            border: 1px solid var(--gray-100);
            border-radius: var(--radius-xl);
            padding: var(--space-6);
            box-shadow: var(--shadow-md);
            position: sticky;
            top: calc(var(--navbar-height) + var(--space-6));
          }

          .prodi-info-card h4 {
            font-size: var(--font-size-base);
            margin-bottom: var(--space-5);
            padding-bottom: var(--space-3);
            border-bottom: 2px solid var(--teal-100);
          }

          .prodi-info-list {
            display: flex;
            flex-direction: column;
            gap: var(--space-4);
          }

          .prodi-info-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .prodi-info-label {
            font-size: var(--font-size-sm);
            color: var(--gray-500);
          }

          .prodi-info-value {
            font-size: var(--font-size-sm);
            font-weight: 600;
            color: var(--gray-800);
          }

          @media (max-width: 768px) {
            .prodi-detail-grid {
              grid-template-columns: 1fr;
            }
            .prodi-detail-header {
              flex-direction: column;
              text-align: center;
            }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="prodi-page">
      <HeroSection
        title="Program Studi"
        subtitle="Tiga program studi unggulan terakreditasi untuk masa depan profesional Anda"
      />

      <section className="section">
        <div className="container">
          <div className="prodi-list">
            {programStudi.map((prodi, i) => {
              const Icon = icons[prodi.icon] || defaultIcons[prodi.kode] || Monitor
              const prodiColor = prodi.color || defaultColors[prodi.kode] || defaultColors.DEFAULT
              return (
                <div key={prodi.id} className={`prodi-list-item animate-fade-in-up delay-${i + 1}`} onClick={() => setSelectedProdi(prodi.id)}>
                  <div className="prodi-list-icon" style={{ background: `${prodiColor}15` }}>
                    <Icon size={36} style={{ color: prodiColor }} />
                  </div>
                  <div className="prodi-list-content">
                    <div className="prodi-list-top">
                      <span className="badge" style={{ background: `${prodiColor}15`, color: prodiColor }}>{prodi.kode}</span>
                      <span className="badge badge-teal"><Award size={12} /> {prodi.akreditasi}</span>
                    </div>
                    <h3>{prodi.nama}</h3>
                    <p className="prodi-list-jenjang">{prodi.jenjang}</p>
                    <p className="prodi-list-desc">{prodi.deskripsi}</p>
                    <div className="prodi-list-meta">
                      <span><Users size={14} /> {prodi.jumlahDosen} Dosen</span>
                      <span><GraduationCap size={14} /> {prodi.jumlahMahasiswa} Mahasiswa</span>
                    </div>
                  </div>
                  <div className="prodi-list-arrow">
                    <ChevronRight size={24} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <style>{`
        .prodi-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
          max-width: 900px;
          margin: 0 auto;
        }

        .prodi-list-item {
          display: flex;
          align-items: center;
          gap: var(--space-6);
          padding: var(--space-6);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          cursor: pointer;
        }

        .prodi-list-item:hover {
          box-shadow: var(--shadow-xl);
          transform: translateX(8px);
          border-color: var(--teal-200);
        }

        .prodi-list-icon {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .prodi-list-content {
          flex: 1;
        }

        .prodi-list-top {
          display: flex;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .prodi-list-top .badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .prodi-list-content h3 {
          font-size: var(--font-size-xl);
          margin-bottom: var(--space-1);
        }

        .prodi-list-jenjang {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          margin-bottom: var(--space-3);
        }

        .prodi-list-desc {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.6;
          margin-bottom: var(--space-3);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .prodi-list-meta {
          display: flex;
          gap: var(--space-4);
        }

        .prodi-list-meta span {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--gray-500);
          font-weight: 500;
        }

        .prodi-list-arrow {
          color: var(--gray-300);
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .prodi-list-item:hover .prodi-list-arrow {
          color: var(--teal-500);
          transform: translateX(4px);
        }

        @media (max-width: 768px) {
          .prodi-list-item {
            flex-direction: column;
            text-align: center;
            align-items: center;
          }
          .prodi-list-top { justify-content: center; }
          .prodi-list-meta { justify-content: center; }
          .prodi-list-arrow { display: none; }
        }
      `}</style>
    </div>
  )
}
