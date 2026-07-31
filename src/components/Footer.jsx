import { GraduationCap, MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, ExternalLink } from 'lucide-react'
import { kontakInfo } from '../data/mockData'

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V0H0Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container">
        <div className="footer-grid">
          {/* About */}
          <div className="footer-col">
            <div className="footer-brand">
              <div className="footer-logo">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="footer-brand-name">POLWIM</h3>
                <p className="footer-brand-sub">Politeknik Wahdah Islamiyah Makassar</p>
              </div>
            </div>
            <p className="footer-desc">
              Institusi pendidikan tinggi vokasi yang menghasilkan lulusan profesional, kompeten, dan berakhlak mulia berdasarkan nilai-nilai Islam.
            </p>
            <div className="footer-socials">
              <a href={kontakInfo.sosialMedia.instagram} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href={kontakInfo.sosialMedia.facebook} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href={kontakInfo.sosialMedia.youtube} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4 className="footer-title">Navigasi</h4>
            <ul className="footer-links">
              <li><button onClick={() => onNavigate('beranda')}>Beranda</button></li>
              <li><button onClick={() => onNavigate('tentang-kami')}>Tentang Kami</button></li>
              <li><button onClick={() => onNavigate('prodi')}>Program Studi</button></li>
              <li><button onClick={() => onNavigate('pmb')}>Penerimaan Mahasiswa Baru</button></li>
              <li><button onClick={() => onNavigate('berita')}>Berita & Pengumuman</button></li>
              <li><button onClick={() => onNavigate('galeri')}>Galeri</button></li>
              <li><button onClick={() => onNavigate('dosen')}>Direktori Dosen</button></li>
              <li><button onClick={() => onNavigate('kontak')}>Kontak</button></li>
            </ul>
          </div>

          {/* External Systems */}
          <div className="footer-col">
            <h4 className="footer-title">Sistem Informasi</h4>
            <ul className="footer-links">
              {kontakInfo.sistemEksternal.map((sys, i) => (
                <li key={i}>
                  <a href={sys.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={12} />
                    {sys.nama}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-title">Kontak</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={16} />
                <span>{kontakInfo.alamat}</span>
              </li>
              <li>
                <Phone size={16} />
                <span>{kontakInfo.telepon}</span>
              </li>
              <li>
                <Mail size={16} />
                <span>{kontakInfo.email}</span>
              </li>
              <li>
                <Clock size={16} />
                <span>{kontakInfo.jamKerja}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom flex flex-wrap items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Politeknik Wahdah Islamiyah Makassar. Hak Cipta Dilindungi.</p>
          <button 
            onClick={() => onNavigate('admin-dashboard')}
            className="text-xs text-teal-200 hover:text-white transition-colors underline flex items-center gap-1 opacity-80 hover:opacity-100"
          >
            Panel Admin CMS
          </button>
        </div>
      </div>

      <style>{`
        .footer {
          position: relative;
          background: linear-gradient(180deg, var(--teal-900) 0%, var(--teal-950) 100%);
          color: var(--teal-100);
          padding-top: var(--space-16);
        }

        .footer-wave {
          position: absolute;
          top: -1px;
          left: 0;
          right: 0;
          color: var(--color-bg);
          line-height: 0;
        }

        .footer-wave svg {
          width: 100%;
          height: 60px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: var(--space-10);
          padding: var(--space-12) 0;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-4);
        }

        .footer-logo {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--teal-500), var(--teal-400));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .footer-brand-name {
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: white;
          line-height: 1.1;
        }

        .footer-brand-sub {
          font-size: var(--font-size-xs);
          color: var(--teal-300);
          font-weight: 500;
        }

        .footer-desc {
          font-size: var(--font-size-sm);
          line-height: 1.7;
          color: var(--teal-200);
          margin-bottom: var(--space-5);
        }

        .footer-socials {
          display: flex;
          gap: var(--space-3);
        }

        .footer-social {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.08);
          color: var(--teal-200);
          transition: all var(--transition-fast);
        }

        .footer-social:hover {
          background: var(--teal-500);
          color: white;
          transform: translateY(-2px);
        }

        .footer-title {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: white;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: var(--space-5);
          padding-bottom: var(--space-3);
          border-bottom: 2px solid var(--teal-700);
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .footer-links button,
        .footer-links a {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-sm);
          color: var(--teal-200);
          transition: all var(--transition-fast);
          text-align: left;
          padding: var(--space-1) 0;
        }

        .footer-links button:hover,
        .footer-links a:hover {
          color: white;
          transform: translateX(4px);
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .footer-contact li {
          display: flex;
          gap: var(--space-3);
          font-size: var(--font-size-sm);
          color: var(--teal-200);
          line-height: 1.5;
        }

        .footer-contact li svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: var(--teal-400);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: var(--space-6) 0;
          text-align: center;
        }

        .footer-bottom p {
          font-size: var(--font-size-sm);
          color: var(--teal-400);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--space-8);
          }
        }
      `}</style>
    </footer>
  )
}
