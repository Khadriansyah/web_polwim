import { useState } from 'react'
import { Plus, Edit2, Trash2, GraduationCap, X, Check, BookOpen, Users, Award } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminProdiPage() {
  const { programStudi, addProdi, updateProdi, deleteProdi } = useAdminData()

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)

  // Form State
  const [formData, setFormData] = useState({
    kode: '',
    nama: '',
    jenjang: 'D-III (Ahli Madya)',
    akreditasi: 'Baik',
    deskripsi: '',
    profilLulusan: '',
    jumlahDosen: 6,
    jumlahMahasiswa: 80
  })

  const openCreateModal = () => {
    setEditingItem(null)
    setFormData({
      kode: '',
      nama: '',
      jenjang: 'D-III (Ahli Madya)',
      akreditasi: 'Baik',
      deskripsi: '',
      profilLulusan: 'Profil Lulusan 1\nProfil Lulusan 2',
      jumlahDosen: 6,
      jumlahMahasiswa: 80
    })
    setIsModalOpen(true)
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setFormData({
      kode: item.kode || '',
      nama: item.nama || '',
      jenjang: item.jenjang || 'D-III (Ahli Madya)',
      akreditasi: item.akreditasi || 'Baik',
      deskripsi: item.deskripsi || '',
      profilLulusan: Array.isArray(item.profilLulusan) ? item.profilLulusan.join('\n') : (item.profilLulusan || ''),
      jumlahDosen: item.jumlahDosen || 6,
      jumlahMahasiswa: item.jumlahMahasiswa || 80
    })
    setIsModalOpen(true)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.nama.trim() || !formData.kode.trim()) return

    if (editingItem) {
      updateProdi(editingItem.id, formData)
    } else {
      addProdi(formData)
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    deleteProdi(id)
    setDeleteConfirmId(null)
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manajemen Program Studi</h1>
          <p className="admin-page-subtitle">Kelola informasi jurusan dan program studi vokasi POLTEKWIM</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          <span>Tambah Program Studi</span>
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {programStudi.map((prodi) => (
          <div key={prodi.id} className="admin-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="badge badge-teal font-mono text-sm px-2.5 py-1 font-bold">
                  {prodi.kode}
                </span>
                <span className="badge badge-emerald flex items-center gap-1 text-xs">
                  <Award size={12} />
                  Akreditasi {prodi.akreditasi}
                </span>
              </div>

              <h3 className="font-bold text-lg text-gray-900 mb-1 leading-snug">{prodi.nama}</h3>
              <p className="text-xs font-semibold text-teal-700 mb-3">{prodi.jenjang}</p>
              
              <p className="text-xs text-gray-600 line-clamp-3 mb-4">{prodi.deskripsi}</p>

              <div className="bg-gray-50 rounded-lg p-3 grid grid-cols-2 gap-2 text-center text-xs mb-4">
                <div>
                  <span className="text-gray-500 block">Jumlah Dosen</span>
                  <strong className="text-sm font-bold text-gray-800">{prodi.jumlahDosen} Dosen</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Mahasiswa</span>
                  <strong className="text-sm font-bold text-gray-800">{prodi.jumlahMahasiswa} Orang</strong>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-gray-100 pt-3">
              <button 
                className="btn btn-outline btn-xs flex items-center gap-1"
                onClick={() => openEditModal(prodi)}
              >
                <Edit2 size={14} />
                <span>Edit Prodi</span>
              </button>
              <button 
                className="action-btn text-rose"
                title="Hapus Prodi"
                onClick={() => setDeleteConfirmId(prodi.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Add/Edit */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content modal-lg animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingItem ? 'Edit Program Studi' : 'Tambah Program Studi Baru'}
              </h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="form-group">
                    <label className="required">Kode Singkat (Singkatan)</label>
                    <input
                      type="text"
                      className="form-control font-mono uppercase"
                      placeholder="Contoh: TRKJ"
                      value={formData.kode}
                      onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group md:col-span-2">
                    <label className="required">Nama Lengkap Program Studi</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: Teknologi Rekayasa Komputer dan Jaringan"
                      value={formData.nama}
                      onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="form-group">
                    <label className="required">Jenjang Pendidikan</label>
                    <select
                      className="form-control"
                      value={formData.jenjang}
                      onChange={(e) => setFormData({ ...formData, jenjang: e.target.value })}
                    >
                      <option value="D-IV (Sarjana Terapan)">D-IV (Sarjana Terapan)</option>
                      <option value="D-III (Ahli Madya)">D-III (Ahli Madya)</option>
                      <option value="S-1 (Sarjana)">S-1 (Sarjana)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="required">Akreditasi</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Baik / Baik Sekali / Unggul"
                      value={formData.akreditasi}
                      onChange={(e) => setFormData({ ...formData, akreditasi: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Jumlah Dosen & Mahasiswa</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Dosen"
                        value={formData.jumlahDosen}
                        onChange={(e) => setFormData({ ...formData, jumlahDosen: parseInt(e.target.value) || 0 })}
                      />
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Mhs"
                        value={formData.jumlahMahasiswa}
                        onChange={(e) => setFormData({ ...formData, jumlahMahasiswa: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group mb-4">
                  <label className="required">Deskripsi Program Studi</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    placeholder="Gambaran umum mengenai keahlian dan kurikulum prodi ini..."
                    value={formData.deskripsi}
                    onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Profil Lulusan / Karir (satu per baris)</label>
                  <textarea
                    rows={4}
                    className="form-control font-mono text-sm"
                    placeholder="Network Engineer&#10;System Administrator&#10;Cyber Security Analyst"
                    value={formData.profilLulusan}
                    onChange={(e) => setFormData({ ...formData, profilLulusan: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  <Check size={18} />
                  <span>{editingItem ? 'Simpan Perubahan' : 'Simpan Prodi'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirmId && (
        <div className="modal-backdrop">
          <div className="modal-content modal-sm text-center animate-fade-in-down">
            <div className="p-4">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <Trash2 size={24} />
              </div>
              <h3 className="font-bold text-lg mb-1">Hapus Program Studi?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Program studi ini akan dihapus dari daftar prodi di website.
              </p>
              <div className="flex gap-2 justify-center">
                <button className="btn btn-outline" onClick={() => setDeleteConfirmId(null)}>
                  Batal
                </button>
                <button className="btn btn-rose" onClick={() => handleDelete(deleteConfirmId)}>
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
