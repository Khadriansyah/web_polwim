import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { pmbInfo as mockPmb, programStudi as mockProdi } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import {
  UserPlus, Award, GraduationCap, CheckCircle2,
  ChevronDown, ChevronUp, ArrowRight, ExternalLink,
  ClipboardList, CreditCard, FileText, Bell, UserCheck, CalendarDays
} from 'lucide-react'

const jalurIcons = { UserPlus, Award, GraduationCap }
const stepIcons = [ClipboardList, FileText, CreditCard, UserCheck, Bell, CalendarDays]

export default function PMBPage({ onNavigate }) {
  const { pmbInfo = mockPmb, programStudi = mockProdi } = useAdminData()
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="pmb-page">
      {/* Hero */}
      <section className="pmb-hero">
        <div className="pmb-hero-bg">
          <div className="hero-orbs">
            <div className="hero-orb" style={{ width: 400, height: 400, background: 'var(--teal-500)', top: '-15%', right: '5%', filter: 'blur(100px)', opacity: 0.2, position: 'absolute', borderRadius: '50%' }}></div>
            <div className="hero-orb" style={{ width: 300, height: 300, background: 'var(--teal-400)', bottom: '5%', left: '10%', filter: 'blur(80px)', opacity: 0.15, position: 'absolute', borderRadius: '50%' }}></div>
          </div>
        </div>
        <div className="container pmb-hero-content">
          <div className="pmb-hero-badge animate-fade-in-up">
            <GraduationCap size={16} />
            {pmbInfo.gelombang} — T.A. {pmbInfo.tahunAkademik}
          </div>
          <h1 className="pmb-hero-title animate-fade-in-up delay-1">
            Penerimaan<br />Mahasiswa Baru
          </h1>
          <p className="pmb-hero-subtitle animate-fade-in-up delay-2">
            Wujudkan masa depan profesionalmu bersama POLTEKWIM. Pendaftaran periode {pmbInfo.periode}.
          </p>
          <div className="animate-fade-in-up delay-3">
            <a href="https://pmb.uwais.ac.id" target="_blank" rel="noopener noreferrer" className="btn btn-white btn-lg">
              <GraduationCap size={20} />
              Daftar Online PMB
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Jalur Pendaftaran */}
      <section className="section">
        <div className="container">
          <SectionTitle title="Jalur Pendaftaran" subtitle="Pilih jalur yang sesuai dengan kemampuan dan prestasimu" />
          <div className="grid grid-3">
            {pmbInfo.jalurPendaftaran.map((jalur, i) => {
              const Icon = jalurIcons[jalur.icon] || UserPlus
              return (
                <div key={i} className={`jalur-card animate-fade-in-up delay-${i + 1}`}>
                  <div className="jalur-card-icon">
                    <Icon size={28} />
                  </div>
                  <h3 className="jalur-card-title">{jalur.nama}</h3>
                  <p className="jalur-card-desc">{jalur.deskripsi}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title="Alur Pendaftaran" subtitle="Langkah mudah untuk menjadi mahasiswa POLTEKWIM" />
          <div className="alur-timeline">
            {pmbInfo.alurPendaftaran.map((step, i) => {
              const Icon = stepIcons[i] || ClipboardList
              return (
                <div key={i} className={`alur-step animate-fade-in-up delay-${i + 1}`}>
                  <div className="alur-step-number">
                    <Icon size={20} />
                  </div>
                  <div className="alur-step-content">
                    <h4>{step.judul}</h4>
                    <p>{step.deskripsi}</p>
                  </div>
                  {i < pmbInfo.alurPendaftaran.length - 1 && <div className="alur-step-line"></div>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Syarat */}
      <section className="section">
        <div className="container">
          <div className="syarat-grid">
            <div className="animate-fade-in-up">
              <SectionTitle title="Syarat Pendaftaran" align="left" />
              <ul className="syarat-list">
                {pmbInfo.syarat.map((syarat, i) => (
                  <li key={i} className="syarat-item">
                    <CheckCircle2 size={18} />
                    <span>{syarat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-fade-in-up delay-2">
              <SectionTitle title="Biaya Pendidikan" align="left" />
              <div className="biaya-table-wrapper">
                <table className="biaya-table">
                  <thead>
                    <tr>
                      <th>Program Studi</th>
                      <th>Pendaftaran</th>
                      <th>SPP/Semester</th>
                      <th>Praktikum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pmbInfo.biaya.map((b, i) => (
                      <tr key={i}>
                        <td className="font-semibold">{b.prodi}</td>
                        <td>{b.pendaftaran}</td>
                        <td>{b.spp}</td>
                        <td>{b.praktikum}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title="Pertanyaan yang Sering Diajukan" subtitle="Temukan jawaban atas pertanyaan umum seputar PMB POLTEKWIM" />
          <div className="faq-list">
            {pmbInfo.faq.map((item, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'faq-item-open' : ''} animate-fade-in-up delay-${(i % 3) + 1}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{item.pertanyaan}</span>
                  {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {openFaq === i && (
                  <div className="faq-answer animate-fade-in">
                    <p>{item.jawaban}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        /* PMB Hero */
        .pmb-hero {
          position: relative;
          min-height: 500px;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--teal-950) 0%, var(--teal-800) 100%);
          overflow: hidden;
          margin-top: var(--navbar-height);
        }

        .pmb-hero-bg {
          position: absolute;
          inset: 0;
        }

        .pmb-hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: var(--space-16) var(--space-6);
        }

        .pmb-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--teal-200);
          font-size: var(--font-size-sm);
          font-weight: 600;
          margin-bottom: var(--space-6);
        }

        .pmb-hero-title {
          font-size: var(--font-size-5xl);
          font-weight: 800;
          color: white;
          line-height: 1.1;
          margin-bottom: var(--space-6);
          letter-spacing: -0.03em;
        }

        .pmb-hero-subtitle {
          font-size: var(--font-size-lg);
          color: var(--teal-200);
          max-width: 550px;
          margin: 0 auto var(--space-8);
          line-height: 1.6;
        }

        /* Jalur */
        .jalur-card {
          text-align: center;
          padding: var(--space-8) var(--space-6);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
        }

        .jalur-card:hover {
          box-shadow: var(--shadow-xl);
          transform: translateY(-6px);
          border-color: var(--teal-200);
        }

        .jalur-card-icon {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-xl);
          background: linear-gradient(135deg, var(--teal-500), var(--teal-400));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-5);
        }

        .jalur-card-title {
          font-size: var(--font-size-lg);
          margin-bottom: var(--space-3);
        }

        .jalur-card-desc {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.6;
        }

        /* Alur */
        .alur-timeline {
          max-width: 700px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .alur-step {
          display: flex;
          gap: var(--space-5);
          padding: var(--space-5) 0;
          position: relative;
          align-items: flex-start;
        }

        .alur-step-number {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--teal-600), var(--teal-500));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
        }

        .alur-step-line {
          position: absolute;
          left: 23px;
          top: 58px;
          bottom: -5px;
          width: 2px;
          background: var(--teal-200);
          z-index: 1;
        }

        .alur-step-content h4 {
          font-size: var(--font-size-base);
          font-weight: 700;
          margin-bottom: var(--space-1);
          margin-top: 4px;
        }

        .alur-step-content p {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.6;
        }

        /* Syarat & Biaya */
        .syarat-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: var(--space-12);
          align-items: start;
        }

        .syarat-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .syarat-item {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--teal-50);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-sm);
          color: var(--gray-700);
          font-weight: 500;
        }

        .syarat-item svg {
          color: var(--teal-500);
          flex-shrink: 0;
          margin-top: 1px;
        }

        .biaya-table-wrapper {
          overflow-x: auto;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
        }

        .biaya-table {
          width: 100%;
          border-collapse: collapse;
          background: white;
        }

        .biaya-table th {
          background: var(--teal-600);
          color: white;
          padding: var(--space-3) var(--space-4);
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-align: left;
          white-space: nowrap;
        }

        .biaya-table td {
          padding: var(--space-3) var(--space-4);
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          border-bottom: 1px solid var(--gray-100);
          white-space: nowrap;
        }

        .biaya-table tr:last-child td {
          border-bottom: none;
        }

        .biaya-table tr:hover td {
          background: var(--teal-50);
        }

        /* FAQ */
        .faq-list {
          max-width: 700px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .faq-item {
          background: white;
          border-radius: var(--radius-lg);
          border: 1px solid var(--gray-100);
          overflow: hidden;
          transition: all var(--transition-base);
        }

        .faq-item:hover {
          border-color: var(--teal-200);
        }

        .faq-item-open {
          box-shadow: var(--shadow-md);
          border-color: var(--teal-300);
        }

        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) var(--space-5);
          font-size: var(--font-size-base);
          font-weight: 600;
          color: var(--gray-800);
          text-align: left;
          gap: var(--space-3);
          transition: color var(--transition-fast);
        }

        .faq-question:hover {
          color: var(--teal-600);
        }

        .faq-question svg {
          color: var(--teal-500);
          flex-shrink: 0;
        }

        .faq-answer {
          padding: 0 var(--space-5) var(--space-5);
        }

        .faq-answer p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .pmb-hero-title { font-size: var(--font-size-3xl); }
          .syarat-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
