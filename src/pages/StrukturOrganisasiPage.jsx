import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { strukturOrganisasi } from '../data/mockData'
import { User, ChevronDown } from 'lucide-react'

export default function StrukturOrganisasiPage() {
  const levelLabels = ['Pimpinan', 'Wakil Direktur', 'Kepala Program Studi']

  return (
    <div className="struktur-org">
      <HeroSection
        title="Struktur Organisasi"
        subtitle="Jajaran pimpinan Politeknik Wahdah Islamiyah Makassar"
      />

      <section className="section">
        <div className="container">
          <div className="org-chart">
            {strukturOrganisasi.map((level, li) => (
              <div key={li} className="org-level">
                <div className="org-level-label animate-fade-in-up">
                  {levelLabels[li]}
                </div>
                <div className={`org-cards org-cards-${level.data.length}`}>
                  {level.data.map((person, pi) => (
                    <div key={pi} className={`org-card animate-fade-in-up delay-${pi + 1}`}>
                      <div className="org-card-avatar">
                        <User size={28} />
                      </div>
                      <h3 className="org-card-name">{person.nama}</h3>
                      <p className="org-card-jabatan">{person.jabatan}</p>
                      {person.prodi && (
                        <span className="badge badge-teal org-card-prodi">{person.prodi}</span>
                      )}
                    </div>
                  ))}
                </div>
                {li < strukturOrganisasi.length - 1 && (
                  <div className="org-connector animate-fade-in">
                    <ChevronDown size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .org-chart {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .org-level {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .org-level-label {
          font-size: var(--font-size-xs);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--teal-600);
          background: var(--teal-50);
          padding: var(--space-1) var(--space-4);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-5);
        }

        .org-cards {
          display: flex;
          gap: var(--space-5);
          justify-content: center;
          width: 100%;
          flex-wrap: wrap;
        }

        .org-cards-1 .org-card {
          max-width: 320px;
        }

        .org-card {
          flex: 1;
          min-width: 220px;
          max-width: 280px;
          text-align: center;
          padding: var(--space-8) var(--space-5);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
        }

        .org-card:hover {
          box-shadow: var(--shadow-xl);
          transform: translateY(-4px);
          border-color: var(--teal-200);
        }

        .org-card-avatar {
          width: 72px;
          height: 72px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--teal-100), var(--teal-50));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal-600);
          margin: 0 auto var(--space-4);
          border: 3px solid var(--teal-200);
        }

        .org-card-name {
          font-size: var(--font-size-base);
          font-weight: 700;
          margin-bottom: var(--space-2);
          line-height: 1.3;
        }

        .org-card-jabatan {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          font-weight: 500;
          margin-bottom: var(--space-2);
        }

        .org-card-prodi {
          margin-top: var(--space-2);
        }

        .org-connector {
          padding: var(--space-4) 0;
          color: var(--teal-300);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
        }

        .org-connector::before {
          content: '';
          width: 2px;
          height: 20px;
          background: var(--teal-200);
        }

        @media (max-width: 768px) {
          .org-cards {
            flex-direction: column;
            align-items: center;
          }
          .org-card {
            width: 100%;
            max-width: 300px;
          }
        }
      `}</style>
    </div>
  )
}
