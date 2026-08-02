import { Users, Newspaper, Image as ImageIcon, GraduationCap, TrendingUp, Plus, Edit3, Settings, Globe, ArrowRight } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminDashboardPage({ onNavigate }) {
  const { beritaList, dosenList, galeriAlbum, programStudi } = useAdminData()

  const stats = [
    { label: 'Total Berita', value: beritaList.length, icon: Newspaper, color: '#0284c7', page: 'admin-berita' },
    { label: 'Total Dosen', value: dosenList.length, icon: Users, color: '#027d72', page: 'admin-dosen' },
    { label: 'Album Galeri', value: galeriAlbum.length, icon: ImageIcon, color: '#d97706', page: 'admin-galeri' },
    { label: 'Program Studi', value: programStudi.length, icon: GraduationCap, color: '#4f46e5', page: 'admin-prodi' },
  ]

  const recentBerita = beritaList.slice(0, 4)

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard Admin</h1>
          <p className="admin-page-subtitle">Ringkasan aktivitas dan kelola informasi website POLTEKWIM (poltekwim.ac.id)</p>
        </div>
        <button className="btn btn-outline" onClick={() => onNavigate('beranda')}>
          <Globe size={16} />
          <span>Lihat Website Publik</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats-grid">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div 
              key={i} 
              className="admin-stat-card clickable"
              onClick={() => onNavigate(stat.page)}
            >
              <div className="admin-stat-icon" style={{ backgroundColor: `${stat.color}18`, color: stat.color }}>
                <Icon size={24} />
              </div>
              <div className="admin-stat-info">
                <div className="admin-stat-value">{stat.value}</div>
                <div className="admin-stat-label">{stat.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="admin-card mb-6">
        <div className="admin-card-header">
          <h3 className="admin-card-title">Aksi Cepat Manajemen</h3>
        </div>
        <div className="admin-quick-actions">
          <button className="quick-action-btn" onClick={() => onNavigate('admin-berita')}>
            <div className="quick-action-icon bg-blue-100 text-blue-600">
              <Plus size={20} />
            </div>
            <div className="quick-action-text">
              <strong>Tambah Berita Baru</strong>
              <span>Publikasikan berita atau pengumuman kampus</span>
            </div>
            <ArrowRight size={16} className="arrow" />
          </button>

          <button className="quick-action-btn" onClick={() => onNavigate('admin-dosen')}>
            <div className="quick-action-icon bg-teal-100 text-teal-600">
              <Users size={20} />
            </div>
            <div className="quick-action-text">
              <strong>Kelola Direktori Dosen</strong>
              <span>Tambah, edit, atau hapus profil dosen & staff</span>
            </div>
            <ArrowRight size={16} className="arrow" />
          </button>

          <button className="quick-action-btn" onClick={() => onNavigate('admin-galeri')}>
            <div className="quick-action-icon bg-amber-100 text-amber-600">
              <ImageIcon size={20} />
            </div>
            <div className="quick-action-text">
              <strong>Upload Album Galeri</strong>
              <span>Kelola dokumentasi foto & video kegiatan</span>
            </div>
            <ArrowRight size={16} className="arrow" />
          </button>

          <button className="quick-action-btn" onClick={() => onNavigate('admin-statis')}>
            <div className="quick-action-icon bg-emerald-100 text-emerald-600">
              <Edit3 size={20} />
            </div>
            <div className="quick-action-text">
              <strong>Edit Info PMB & Profil</strong>
              <span>Update alur PMB, syarat, dan Visi Misi</span>
            </div>
            <ArrowRight size={16} className="arrow" />
          </button>
        </div>
      </div>

      {/* Recent Items & Log */}
      <div className="admin-grid-2">
        <div className="admin-card">
          <div className="admin-card-header flex items-center justify-between">
            <h3 className="admin-card-title">Berita Terbaru</h3>
            <button className="text-xs text-teal font-semibold hover:underline" onClick={() => onNavigate('admin-berita')}>
              Kelola Semua
            </button>
          </div>
          <div className="admin-card-body">
            <ul className="admin-recent-list">
              {recentBerita.map((berita) => (
                <li key={berita.id} className="admin-recent-item">
                  <div className="admin-recent-info">
                    <h4 className="font-semibold text-sm line-clamp-1">{berita.judul}</h4>
                    <span className="text-xs text-gray-500">{berita.tanggal} • {berita.kategori}</span>
                  </div>
                  <span className="badge badge-teal text-xs">Published</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h3 className="admin-card-title">Log Aktivitas Administrator</h3>
          </div>
          <div className="admin-card-body">
            <ul className="admin-recent-list">
              <li className="admin-recent-item">
                <div className="admin-recent-info">
                  <h4>Administrator login ke Panel Admin</h4>
                  <span className="text-xs text-gray-500">Hari ini, 08:30 WITA</span>
                </div>
                <span className="badge badge-outline text-xs">Sistem</span>
              </li>
              <li className="admin-recent-item">
                <div className="admin-recent-info">
                  <h4>Berita "{beritaList[0]?.judul || 'Informasi Kampus'}" diperbarui</h4>
                  <span className="text-xs text-gray-500">Kemarin, 14:15 WITA</span>
                </div>
                <span className="badge badge-teal text-xs">Update</span>
              </li>
              <li className="admin-recent-item">
                <div className="admin-recent-info">
                  <h4>Album galeri "{galeriAlbum[0]?.judul || 'Kegiatan'}" ditambahkan</h4>
                  <span className="text-xs text-gray-500">25 Juli 2026</span>
                </div>
                <span className="badge badge-teal text-xs">Galeri</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
