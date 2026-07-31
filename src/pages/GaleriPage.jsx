import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import { galeriAlbum as mockGaleri } from '../data/mockData'
import { useAdminData } from '../context/AdminDataContext'
import { Image, Calendar, ArrowLeft, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react'

export default function GaleriPage() {
  const { galeriAlbum = mockGaleri } = useAdminData()
  const [selectedAlbum, setSelectedAlbum] = useState(null)
  const [lightboxPhoto, setLightboxPhoto] = useState(null)

  const album = selectedAlbum ? galeriAlbum.find(a => a.id === selectedAlbum) : null

  // Lightbox
  const openLightbox = (index) => setLightboxPhoto(index)
  const closeLightbox = () => setLightboxPhoto(null)
  const prevPhoto = () => {
    if (album && lightboxPhoto > 0) setLightboxPhoto(lightboxPhoto - 1)
  }
  const nextPhoto = () => {
    if (album && lightboxPhoto < album.photos.length - 1) setLightboxPhoto(lightboxPhoto + 1)
  }

  // Album Detail
  if (album) {
    return (
      <div className="galeri-detail">
        <HeroSection title={album.judul} subtitle={album.deskripsi} compact />
        <section className="section">
          <div className="container">
            <button className="btn btn-outline btn-sm" style={{ marginBottom: 'var(--space-8)' }} onClick={() => setSelectedAlbum(null)}>
              <ArrowLeft size={16} /> Kembali ke Galeri
            </button>
            <div className="galeri-detail-info animate-fade-in-up">
              <Calendar size={16} />
              <span>{new Date(album.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span>•</span>
              <Camera size={16} />
              <span>{album.jumlahFoto} Foto</span>
            </div>
            <div className="galeri-photo-grid">
              {album.photos.map((photo, i) => (
                <div
                  key={photo.id}
                  className={`galeri-photo-item animate-scale-in delay-${(i % 4) + 1}`}
                  onClick={() => openLightbox(i)}
                >
                  <div className="img-placeholder img-placeholder-dark galeri-photo-img">
                    <span>{photo.caption}</span>
                  </div>
                  <div className="galeri-photo-overlay">
                    <Image size={24} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightboxPhoto !== null && (
          <div className="lightbox-overlay" onClick={closeLightbox}>
            <button className="lightbox-close" onClick={closeLightbox}><X size={24} /></button>
            {lightboxPhoto > 0 && (
              <button className="lightbox-nav lightbox-prev" onClick={e => { e.stopPropagation(); prevPhoto() }}>
                <ChevronLeft size={28} />
              </button>
            )}
            <div className="lightbox-content" onClick={e => e.stopPropagation()}>
              <div className="img-placeholder img-placeholder-dark lightbox-image">
                <span style={{ fontSize: 'var(--font-size-lg)' }}>{album.photos[lightboxPhoto].caption}</span>
              </div>
              <p className="lightbox-caption">{album.photos[lightboxPhoto].caption}</p>
              <p className="lightbox-counter">{lightboxPhoto + 1} / {album.photos.length}</p>
            </div>
            {lightboxPhoto < album.photos.length - 1 && (
              <button className="lightbox-nav lightbox-next" onClick={e => { e.stopPropagation(); nextPhoto() }}>
                <ChevronRight size={28} />
              </button>
            )}
          </div>
        )}

        <style>{`
          .galeri-detail-info {
            display: flex;
            align-items: center;
            gap: var(--space-2);
            font-size: var(--font-size-sm);
            color: var(--gray-500);
            margin-bottom: var(--space-8);
          }
          .galeri-detail-info svg {
            color: var(--teal-500);
          }
          .galeri-photo-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: var(--space-4);
          }
          .galeri-photo-item {
            position: relative;
            border-radius: var(--radius-xl);
            overflow: hidden;
            cursor: pointer;
            aspect-ratio: 4/3;
          }
          .galeri-photo-img {
            width: 100%;
            height: 100%;
          }
          .galeri-photo-overlay {
            position: absolute;
            inset: 0;
            background: rgba(13, 148, 136, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            opacity: 0;
            transition: opacity var(--transition-base);
          }
          .galeri-photo-item:hover .galeri-photo-overlay {
            opacity: 1;
          }
          .lightbox-content {
            text-align: center;
          }
          .lightbox-image {
            width: 85vw;
            max-width: 900px;
            height: 60vh;
            border-radius: var(--radius-xl);
          }
          .lightbox-caption {
            color: white;
            margin-top: var(--space-4);
            font-size: var(--font-size-base);
            font-weight: 500;
          }
          .lightbox-counter {
            color: var(--teal-300);
            font-size: var(--font-size-sm);
            margin-top: var(--space-2);
          }
          @media (max-width: 768px) {
            .galeri-photo-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 480px) {
            .galeri-photo-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </div>
    )
  }

  // Album List
  return (
    <div className="galeri-page">
      <HeroSection
        title="Galeri Kegiatan"
        subtitle="Dokumentasi foto berbagai kegiatan akademik dan kemahasiswaan"
      />

      <section className="section">
        <div className="container">
          <div className="galeri-grid">
            {galeriAlbum.map((alb, i) => (
              <div
                key={alb.id}
                className={`galeri-album-card animate-fade-in-up delay-${(i % 3) + 1}`}
                onClick={() => { setSelectedAlbum(alb.id); window.scrollTo(0, 0) }}
              >
                <div className="galeri-album-image img-placeholder img-placeholder-dark">
                  <span>{alb.judul}</span>
                </div>
                <div className="galeri-album-overlay">
                  <div className="galeri-album-info">
                    <h3>{alb.judul}</h3>
                    <p>{alb.deskripsi}</p>
                    <div className="galeri-album-meta">
                      <span><Camera size={14} /> {alb.jumlahFoto} Foto</span>
                      <span><Calendar size={14} /> {new Date(alb.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .galeri-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        .galeri-album-card {
          position: relative;
          border-radius: var(--radius-xl);
          overflow: hidden;
          cursor: pointer;
          aspect-ratio: 4/3;
          transition: transform var(--transition-base);
        }

        .galeri-album-card:hover {
          transform: translateY(-6px);
        }

        .galeri-album-image {
          width: 100%;
          height: 100%;
        }

        .galeri-album-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.8) 100%);
          display: flex;
          align-items: flex-end;
          padding: var(--space-5);
          transition: all var(--transition-base);
        }

        .galeri-album-card:hover .galeri-album-overlay {
          background: linear-gradient(180deg, rgba(13,148,136,0.1) 0%, rgba(0,0,0,0.85) 100%);
        }

        .galeri-album-info h3 {
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: white;
          margin-bottom: var(--space-2);
        }

        .galeri-album-info p {
          font-size: var(--font-size-sm);
          color: rgba(255,255,255,0.7);
          line-height: 1.5;
          margin-bottom: var(--space-3);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .galeri-album-meta {
          display: flex;
          gap: var(--space-4);
        }

        .galeri-album-meta span {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--teal-300);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .galeri-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 480px) {
          .galeri-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
