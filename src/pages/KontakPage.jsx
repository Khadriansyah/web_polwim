import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import { kontakInfo as mockKontak } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram, Facebook, Youtube } from 'lucide-react'

export default function KontakPage() {
  const { kontakInfo = mockKontak } = useAdminData()
  const [formData, setFormData] = useState({ nama: '', email: '', subjek: '', pesan: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ nama: '', email: '', subjek: '', pesan: '' })
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="kontak-page">
      <HeroSection
        title="Kontak & Lokasi"
        subtitle="Hubungi kami atau kunjungi kampus Politeknik Wahdah Islamiyah Makassar"
      />

      <section className="section">
        <div className="container">
          <div className="kontak-grid">
            {/* Info Kontak */}
            <div className="kontak-info animate-fade-in-up">
              <SectionTitle title="Informasi Kontak" align="left" />

              <div className="kontak-cards">
                <div className="kontak-card">
                  <div className="kontak-card-icon">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4>Alamat</h4>
                    <p>{kontakInfo.alamat}</p>
                  </div>
                </div>
                <div className="kontak-card">
                  <div className="kontak-card-icon">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4>Telepon & WhatsApp</h4>
                    <p>{kontakInfo.telepon}</p>
                    <p>WA: {kontakInfo.whatsapp}</p>
                  </div>
                </div>
                <div className="kontak-card">
                  <div className="kontak-card-icon">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>{kontakInfo.email}</p>
                  </div>
                </div>
                <div className="kontak-card">
                  <div className="kontak-card-icon">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h4>Jam Kerja</h4>
                    <p>{kontakInfo.jamKerja}</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="kontak-socials">
                <h4>Media Sosial</h4>
                <div className="kontak-social-links">
                  <a href={kontakInfo.sosialMedia.instagram} target="_blank" rel="noopener noreferrer" className="kontak-social">
                    <Instagram size={20} /> Instagram
                  </a>
                  <a href={kontakInfo.sosialMedia.facebook} target="_blank" rel="noopener noreferrer" className="kontak-social">
                    <Facebook size={20} /> Facebook
                  </a>
                  <a href={kontakInfo.sosialMedia.youtube} target="_blank" rel="noopener noreferrer" className="kontak-social">
                    <Youtube size={20} /> YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* Form Kontak */}
            <div className="kontak-form-wrapper animate-fade-in-up delay-2">
              <SectionTitle title="Kirim Pesan" align="left" />
              {submitted ? (
                <div className="kontak-success animate-scale-in">
                  <CheckCircle2 size={48} />
                  <h3>Pesan Terkirim!</h3>
                  <p>Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.</p>
                </div>
              ) : (
                <form className="kontak-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="nama">Nama Lengkap</label>
                    <input
                      className="form-input"
                      id="nama"
                      name="nama"
                      type="text"
                      placeholder="Masukkan nama lengkap"
                      value={formData.nama}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                      className="form-input"
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Masukkan email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="subjek">Subjek</label>
                    <input
                      className="form-input"
                      id="subjek"
                      name="subjek"
                      type="text"
                      placeholder="Subjek pesan"
                      value={formData.subjek}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="pesan">Pesan</label>
                    <textarea
                      className="form-textarea"
                      id="pesan"
                      name="pesan"
                      placeholder="Tulis pesan Anda..."
                      value={formData.pesan}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                    <Send size={18} />
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-sm section-alt">
        <div className="container">
          <SectionTitle title="Lokasi Kampus" />
          <div className="kontak-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.6!2d119.487!3d-5.177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMakassar!5e0!3m2!1sid!2sid!4v1"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: 'var(--radius-xl)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi POLTEKWIM"
            ></iframe>
          </div>
        </div>
      </section>

      <style>{`
        .kontak-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-12);
          align-items: start;
        }

        .kontak-cards {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          margin-bottom: var(--space-8);
        }

        .kontak-card {
          display: flex;
          gap: var(--space-4);
          padding: var(--space-5);
          background: white;
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
        }

        .kontak-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--teal-200);
        }

        .kontak-card-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-lg);
          background: var(--teal-50);
          color: var(--teal-600);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .kontak-card h4 {
          font-size: var(--font-size-sm);
          font-weight: 700;
          margin-bottom: var(--space-1);
        }

        .kontak-card p {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          line-height: 1.5;
        }

        .kontak-socials h4 {
          font-size: var(--font-size-sm);
          font-weight: 700;
          margin-bottom: var(--space-4);
        }

        .kontak-social-links {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .kontak-social {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-lg);
          background: var(--teal-50);
          color: var(--teal-700);
          font-size: var(--font-size-sm);
          font-weight: 600;
          transition: all var(--transition-fast);
        }

        .kontak-social:hover {
          background: var(--teal-600);
          color: white;
          transform: translateY(-2px);
        }

        /* Form */
        .kontak-form-wrapper {
          background: white;
          padding: var(--space-8);
          border-radius: var(--radius-2xl);
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-lg);
        }

        .kontak-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        .kontak-success {
          text-align: center;
          padding: var(--space-12) var(--space-4);
          color: var(--teal-600);
        }

        .kontak-success svg {
          margin-bottom: var(--space-4);
        }

        .kontak-success h3 {
          color: var(--teal-700);
          margin-bottom: var(--space-2);
        }

        .kontak-success p {
          color: var(--gray-500);
          font-size: var(--font-size-sm);
        }

        .kontak-map {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--gray-100);
        }

        @media (max-width: 768px) {
          .kontak-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
