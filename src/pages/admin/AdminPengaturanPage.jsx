import { useState } from 'react'
import { Settings, Save, CheckCircle2, Globe, Share2, ExternalLink, Search, Plus, Trash2, Lock, KeyRound, Eye, EyeOff, BarChart3 } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminPengaturanPage() {
  const { kontakInfo, updateKontakInfo, statistikKampus, updateStatistikKampus, changePassword } = useAdminData()

  const [showSavedNotification, setShowSavedNotification] = useState(false)

  // Password change state
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' })
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)

  const [formData, setFormData] = useState({
    alamat: kontakInfo.alamat || '',
    telepon: kontakInfo.telepon || '',
    whatsapp: kontakInfo.whatsapp || '',
    email: kontakInfo.email || '',
    website: kontakInfo.website || 'https://poltekwim.ac.id',
    jamKerja: kontakInfo.jamKerja || 'Senin — Jumat: 08:00 — 16:00 WITA',
    sosialMedia: {
      instagram: kontakInfo.sosialMedia?.instagram || '',
      facebook: kontakInfo.sosialMedia?.facebook || '',
      youtube: kontakInfo.sosialMedia?.youtube || '',
      tiktok: kontakInfo.sosialMedia?.tiktok || ''
    },
    sistemEksternal: kontakInfo.sistemEksternal ? [...kontakInfo.sistemEksternal] : [],
    seoTitle: 'Politeknik Wahdah Islamiyah Makassar | Kampus Vokasi Islami (poltekwim.ac.id)',
    seoDescription: 'Website resmi Politeknik Wahdah Islamiyah Makassar (POLTEKWIM). Menyelenggarakan pendidikan vokasi D-III dan D-IV berbasis kompetensi dan nilai Islam.'
  })

  const [statsData, setStatsData] = useState({
    programStudi: statistikKampus.programStudi || 3,
    dosen: statistikKampus.dosen || 17,
    mahasiswaAktif: statistikKampus.mahasiswaAktif || 295,
    lulusan: statistikKampus.lulusan || 0
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateKontakInfo(formData)
    updateStatistikKampus(statsData)
    setShowSavedNotification(true)
    setTimeout(() => setShowSavedNotification(false), 3000)
  }

  const handleSosmedChange = (key, val) => {
    setFormData({
      ...formData,
      sosialMedia: { ...formData.sosialMedia, [key]: val }
    })
  }

  const handleExternalSystemChange = (index, field, val) => {
    const updated = [...formData.sistemEksternal]
    updated[index] = { ...updated[index], [field]: val }
    setFormData({ ...formData, sistemEksternal: updated })
  }

  const addExternalSystem = () => {
    setFormData({
      ...formData,
      sistemEksternal: [
        ...formData.sistemEksternal,
        { nama: 'Nama Sistem Baru', url: 'https://', deskripsi: 'Deskripsi singkat' }
      ]
    })
  }

  const removeExternalSystem = (index) => {
    setFormData({
      ...formData,
      sistemEksternal: formData.sistemEksternal.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Pengaturan Umum Website</h1>
          <p className="admin-page-subtitle">Kelola informasi kontak kampus, media sosial, sistem eksternal, dan meta SEO</p>
        </div>
      </div>

      {showSavedNotification && (
        <div className="admin-alert admin-alert-success flex items-center gap-2 mb-6 animate-fade-in-down">
          <CheckCircle2 size={18} />
          <span>Pengaturan umum website berhasil diperbarui!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Kontak & Lokasi */}
        <div className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <Globe size={18} className="text-teal" />
            Informasi Kontak & Alamat Kampus
          </h3>

          <div className="form-group mb-4">
            <label className="required font-semibold text-sm">Alamat Lengkap Kampus</label>
            <textarea
              rows={2}
              className="form-control text-sm"
              value={formData.alamat}
              onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="form-group">
              <label className="required font-semibold text-sm">Nomor Telepon Kantor</label>
              <input
                type="text"
                className="form-control text-sm"
                value={formData.telepon}
                onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="required font-semibold text-sm">Nomor WhatsApp PMB</label>
              <input
                type="text"
                className="form-control text-sm"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="required font-semibold text-sm">Email Resmi Kampus</label>
              <input
                type="email"
                className="form-control text-sm"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="font-semibold text-sm">Domain Utama Website</label>
              <input
                type="text"
                className="form-control text-sm"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="font-semibold text-sm">Jam Operasional Layanan</label>
              <input
                type="text"
                className="form-control text-sm"
                value={formData.jamKerja}
                onChange={(e) => setFormData({ ...formData, jamKerja: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Media Sosial */}
        <div className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <Share2 size={18} className="text-teal" />
            Tautan Media Sosial Resmi
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-group">
              <label className="text-xs font-semibold text-gray-700">Instagram URL</label>
              <input
                type="url"
                className="form-control text-sm"
                value={formData.sosialMedia.instagram}
                onChange={(e) => handleSosmedChange('instagram', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="text-xs font-semibold text-gray-700">Facebook URL</label>
              <input
                type="url"
                className="form-control text-sm"
                value={formData.sosialMedia.facebook}
                onChange={(e) => handleSosmedChange('facebook', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="text-xs font-semibold text-gray-700">YouTube Channel URL</label>
              <input
                type="url"
                className="form-control text-sm"
                value={formData.sosialMedia.youtube}
                onChange={(e) => handleSosmedChange('youtube', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="text-xs font-semibold text-gray-700">TikTok URL</label>
              <input
                type="url"
                className="form-control text-sm"
                value={formData.sosialMedia.tiktok}
                onChange={(e) => handleSosmedChange('tiktok', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Tautan Sistem Informasi Eksternal */}
        <div className="admin-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
              <ExternalLink size={18} className="text-teal" />
              Sistem Informasi Eksternal (SIAKAD, E-Learning, dll)
            </h3>
            <button
              type="button"
              className="btn btn-outline btn-xs flex items-center gap-1"
              onClick={addExternalSystem}
            >
              <Plus size={14} />
              <span>Tambah Tautan</span>
            </button>
          </div>

          <div className="space-y-3">
            {formData.sistemEksternal.map((sys, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <input
                  type="text"
                  className="form-control text-sm md:w-1/4"
                  placeholder="Nama Sistem"
                  value={sys.nama}
                  onChange={(e) => handleExternalSystemChange(idx, 'nama', e.target.value)}
                />
                <input
                  type="text"
                  className="form-control text-sm md:w-2/4"
                  placeholder="URL Tautan"
                  value={sys.url}
                  onChange={(e) => handleExternalSystemChange(idx, 'url', e.target.value)}
                />
                <input
                  type="text"
                  className="form-control text-sm md:w-1/4"
                  placeholder="Deskripsi"
                  value={sys.deskripsi || ''}
                  onChange={(e) => handleExternalSystemChange(idx, 'deskripsi', e.target.value)}
                />
                <button
                  type="button"
                  className="action-btn text-rose flex-shrink-0"
                  onClick={() => removeExternalSystem(idx)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Meta SEO */}
        <div className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <Search size={18} className="text-teal" />
            Pengaturan Meta SEO Dasar
          </h3>

          <div className="form-group mb-4">
            <label className="font-semibold text-sm">Judul Meta Halaman (Page Title)</label>
            <input
              type="text"
              className="form-control text-sm"
              value={formData.seoTitle}
              onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="font-semibold text-sm">Deskripsi Meta (Meta Description)</label>
            <textarea
              rows={3}
              className="form-control text-sm"
              value={formData.seoDescription}
              onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
            />
          </div>
        </div>

        {/* Statistik Utama Kampus */}
        <div className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-teal" />
            Statistik Utama Kampus (Tampil di Beranda Utama)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="form-group">
              <label className="font-semibold text-sm">Jumlah Program Studi</label>
              <input
                type="number"
                className="form-control text-sm"
                value={statsData.programStudi}
                onChange={(e) => setStatsData({ ...statsData, programStudi: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="form-group">
              <label className="font-semibold text-sm">Jumlah Dosen Profesional</label>
              <input
                type="number"
                className="form-control text-sm"
                value={statsData.dosen}
                onChange={(e) => setStatsData({ ...statsData, dosen: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="form-group">
              <label className="font-semibold text-sm">Jumlah Mahasiswa Aktif</label>
              <input
                type="number"
                className="form-control text-sm"
                value={statsData.mahasiswaAktif}
                onChange={(e) => setStatsData({ ...statsData, mahasiswaAktif: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="form-group">
              <label className="font-semibold text-sm">Total Alumni / Lulusan</label>
              <input
                type="number"
                className="form-control text-sm"
                value={statsData.lulusan}
                onChange={(e) => setStatsData({ ...statsData, lulusan: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            <span>Simpan Seluruh Pengaturan</span>
          </button>
        </div>
      </form>

      {/* Keamanan Akun — Ganti Password */}
      <div className="admin-card p-6" style={{ marginTop: '1.5rem' }}>
        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
          <KeyRound size={18} className="text-teal" />
          Keamanan Akun — Ubah Password
        </h3>

        {passwordMsg.text && (
          <div className={`admin-alert ${passwordMsg.type === 'success' ? 'admin-alert-success' : 'admin-alert-danger'} flex items-center gap-2 mb-4 animate-fade-in-down`}>
            {passwordMsg.type === 'success' ? <CheckCircle2 size={18} /> : <Lock size={18} />}
            <span>{passwordMsg.text}</span>
          </div>
        )}

        <form onSubmit={async (e) => {
          e.preventDefault()
          setPasswordMsg({ type: '', text: '' })

          if (passwordForm.newPassword.length < 6) {
            setPasswordMsg({ type: 'error', text: 'Password baru minimal 6 karakter.' })
            return
          }
          if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setPasswordMsg({ type: 'error', text: 'Konfirmasi password tidak cocok.' })
            return
          }

          setPasswordLoading(true)
          const result = await changePassword(passwordForm.currentPassword, passwordForm.newPassword)
          setPasswordLoading(false)

          if (result.success) {
            setPasswordMsg({ type: 'success', text: result.message })
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
          } else {
            setPasswordMsg({ type: 'error', text: result.message })
          }
        }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="form-group">
              <label className="required font-semibold text-sm">Password Saat Ini</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  className="form-control text-sm"
                  placeholder="Masukkan password lama"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="input-eye-btn"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="required font-semibold text-sm">Password Baru</label>
              <div className="input-with-icon">
                <KeyRound size={18} className="input-icon" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  className="form-control text-sm"
                  placeholder="Minimal 6 karakter"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="input-eye-btn"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="required font-semibold text-sm">Konfirmasi Password Baru</label>
              <div className="input-with-icon">
                <KeyRound size={18} className="input-icon" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  className="form-control text-sm"
                  placeholder="Ulangi password baru"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  required
                  minLength={6}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary" disabled={passwordLoading}>
              <Lock size={16} />
              <span>{passwordLoading ? 'Memproses...' : 'Ubah Password'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
