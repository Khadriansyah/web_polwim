import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { halamanStatis as mockStatis } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { Eye, Target, CheckCircle2, Compass } from 'lucide-react'

export default function VisiMisiPage() {
  const { halamanStatis = mockStatis } = useAdminData()
  return (
    <div className="visi-misi">
      <HeroSection
        title="Visi & Misi"
        subtitle="Arah dan tujuan Politeknik Wahdah Islamiyah Makassar"
      />

      {/* Visi */}
      <section className="section">
        <div className="container">
          <div className="visi-section animate-fade-in-up">
            <div className="visi-icon-wrapper">
              <Eye size={36} />
            </div>
            <h2 className="visi-label">Visi</h2>
            <p className="visi-text">{halamanStatis.visi}</p>
          </div>
        </div>
      </section>

      {/* Misi */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            title="Misi"
            subtitle="Lima misi utama yang menjadi landasan seluruh kegiatan institusi"
          />
          <div className="misi-list">
            {halamanStatis.misi.map((misi, i) => (
              <div key={i} className={`misi-item animate-fade-in-up delay-${i + 1}`}>
                <div className="misi-number">{String(i + 1).padStart(2, '0')}</div>
                <div className="misi-content">
                  <p>{misi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tujuan */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Tujuan Institusi"
            subtitle="Target yang ingin dicapai oleh Politeknik Wahdah Islamiyah Makassar"
          />
          <div className="grid grid-2 tujuan-grid">
            {halamanStatis.tujuan.map((tujuan, i) => (
              <div key={i} className={`tujuan-card animate-fade-in-up delay-${i + 1}`}>
                <div className="tujuan-card-icon">
                  <CheckCircle2 size={24} />
                </div>
                <p className="tujuan-card-text">{tujuan}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .visi-section {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
          padding: var(--space-8);
        }

        .visi-icon-wrapper {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-2xl);
          background: linear-gradient(135deg, var(--teal-500), var(--teal-400));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin: 0 auto var(--space-6);
          box-shadow: 0 8px 24px rgba(13, 148, 136, 0.3);
        }

        .visi-label {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: var(--teal-600);
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: var(--space-4);
        }

        .visi-text {
          font-size: var(--font-size-2xl);
          font-weight: 600;
          color: var(--gray-800);
          line-height: 1.5;
          font-style: italic;
        }

        /* Misi */
        .misi-list {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .misi-item {
          display: flex;
          gap: var(--space-5);
          padding: var(--space-6);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          align-items: flex-start;
        }

        .misi-item:hover {
          box-shadow: var(--shadow-lg);
          transform: translateX(8px);
          border-color: var(--teal-200);
        }

        .misi-number {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          color: var(--teal-500);
          flex-shrink: 0;
          line-height: 1.2;
          opacity: 0.7;
        }

        .misi-content p {
          font-size: var(--font-size-base);
          color: var(--gray-600);
          line-height: 1.7;
        }

        /* Tujuan */
        .tujuan-card {
          display: flex;
          gap: var(--space-4);
          padding: var(--space-6);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          align-items: flex-start;
        }

        .tujuan-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
          border-color: var(--teal-200);
        }

        .tujuan-card-icon {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-lg);
          background: var(--teal-50);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal-600);
          flex-shrink: 0;
        }

        .tujuan-card-text {
          font-size: var(--font-size-base);
          color: var(--gray-600);
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .visi-text {
            font-size: var(--font-size-xl);
          }

          .misi-item {
            flex-direction: column;
            gap: var(--space-3);
          }
        }
      `}</style>
    </div>
  )
}
