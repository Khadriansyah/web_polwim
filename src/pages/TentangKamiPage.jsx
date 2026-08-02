import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { halamanStatis as mockStatis } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { MapPin, Calendar, Award, BookOpen } from 'lucide-react'

export default function TentangKamiPage() {
  const { halamanStatis = mockStatis } = useAdminData()
  return (
    <div className="tentang-kami">
      <HeroSection
        title="Tentang Kami"
        subtitle="Mengenal lebih dekat Politeknik Wahdah Islamiyah Makassar"
      />

      <section className="section">
        <div className="container">
          <div className="tentang-grid">
            <div className="tentang-content animate-fade-in-up">
              <SectionTitle title="Profil Institusi" align="left" />
              {halamanStatis.sejarah.split('\n\n').map((p, i) => (
                <p key={i} className="tentang-text">{p}</p>
              ))}
            </div>
            <div className="tentang-visual animate-fade-in-up delay-2">
              <div className="tentang-image img-placeholder img-placeholder-dark" style={{ height: '350px', borderRadius: 'var(--radius-xl)' }}>
                <span>Kampus POLTEKWIM</span>
              </div>
              <div className="tentang-facts">
                {[
                  { icon: Calendar, label: 'Tahun Berdiri', value: '2019' },
                  { icon: MapPin, label: 'Lokasi', value: 'Makassar, Sulsel' },
                  { icon: Award, label: 'Status', value: 'Swasta' },
                  { icon: BookOpen, label: 'Program Studi', value: '3 Prodi' }
                ].map((fact, i) => (
                  <div key={i} className="tentang-fact">
                    <fact.icon size={18} />
                    <div>
                      <div className="tentang-fact-label">{fact.label}</div>
                      <div className="tentang-fact-value">{fact.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-teal">
        <div className="container text-center">
          <SectionTitle title="Yayasan Wahdah Islamiyah" light />
          <p className="tentang-yayasan-text">
            Politeknik Wahdah Islamiyah Makassar bernaung di bawah <strong>Yayasan Wahdah Islamiyah</strong>,
            sebuah organisasi Islam yang berpusat di Makassar, Sulawesi Selatan. Yayasan ini aktif dalam
            bidang dakwah, pendidikan, dan sosial kemasyarakatan, dengan jaringan yang luas di seluruh Indonesia.
          </p>
        </div>
      </section>

      <style>{`
        .tentang-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-12);
          align-items: start;
        }

        .tentang-text {
          font-size: var(--font-size-base);
          color: var(--gray-600);
          line-height: 1.8;
          margin-bottom: var(--space-5);
        }

        .tentang-facts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
          margin-top: var(--space-6);
        }

        .tentang-fact {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4);
          background: white;
          border-radius: var(--radius-lg);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
        }

        .tentang-fact svg {
          color: var(--teal-600);
          flex-shrink: 0;
        }

        .tentang-fact-label {
          font-size: var(--font-size-xs);
          color: var(--gray-400);
          font-weight: 500;
        }

        .tentang-fact-value {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: var(--gray-800);
        }

        .tentang-yayasan-text {
          font-size: var(--font-size-lg);
          color: var(--teal-100);
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto;
        }

        .tentang-yayasan-text strong {
          color: white;
        }

        @media (max-width: 768px) {
          .tentang-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
