import { useState } from 'react'
import { Plus, Search, Edit2, Trash2, Eye, X, Users, Check, Filter, Mail } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminDosenPage() {
  const { dosenList, programStudi, addDosen, updateDosen, deleteDosen } = useAdminData()

  const [searchTerm, setSearchTerm] = useState('')
  const [prodiFilter, setProdiFilter] = useState('Semua')

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  const [previewItem, setPreviewItem] = useState(null)

  // Form State
  const [formData, setFormData] = useState({
    nama: '',
    gelar: '',
    prodi: 'TRKJ',
    jabatan: 'Dosen Tetap',
    email: '',
    bio: '',
    bidangKeahlian: '',
    foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80'
  })

  const openCreateModal = () => {
    setEditingItem(null)
    setFormData({
      nama: '',
      gelar: '',
      prodi: programStudi[0]?.kode || 'TRKJ',
      jabatan: 'Dosen Tetap',
      email: '',
      bio: '',
      bidangKeahlian: 'Jaringan, Pemrograman',
      foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80'
    })
    setIsModalOpen(true)
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setFormData({
      nama: item.nama || '',
      gelar: item.gelar || '',
      prodi: item.prodi || 'TRKJ',
      jabatan: item.jabatan || 'Dosen Tetap',
      email: item.email || '',
      bio: item.bio || '',
      bidangKeahlian: Array.isArray(item.bidangKeahlian) ? item.bidangKeahlian.join(', ') : (item.bidangKeahlian || ''),
      foto: item.foto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80'
    })
    setIsModalOpen(true)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.nama.trim()) return

    if (editingItem) {
      updateDosen(editingItem.id, formData)
    } else {
      addDosen(formData)
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    deleteDosen(id)
    setDeleteConfirmId(null)
  }

  const filteredDosen = dosenList.filter(d => {
    const matchSearch = d.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.gelar.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.jabatan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.prodi.toLowerCase().includes(searchTerm.toLowerCase())
    const matchProdi = prodiFilter === 'Semua' || d.prodi === prodiFilter
    return matchSearch && matchProdi
  })

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Direktori Dosen & Staff</h1>
          <p className="admin-page-subtitle">Kelola daftar tenaga pengajar dan struktural kampus POLTEKWIM</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          <span>Tambah Dosen Baru</span>
        </button>
      </div>

      <div className="admin-card">
        {/* Toolbar */}
        <div className="admin-card-toolbar flex-wrap gap-3">
          <div className="search-box flex-1">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Cari nama dosen, gelar, atau jabatan..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-500" />
            <select 
              className="form-control text-sm select-auto"
              value={prodiFilter}
              onChange={(e) => setProdiFilter(e.target.value)}
            >
              <option value="Semua">Semua Program Studi</option>
              {programStudi.map(p => (
                <option key={p.id} value={p.kode}>{p.kode} - {p.nama}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nama & Gelar</th>
                <th>Program Studi</th>
                <th>Jabatan</th>
                <th>Email Kontak</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredDosen.map((dosen) => (
                <tr key={dosen.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {dosen.nama.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{dosen.nama}, {dosen.gelar}</div>
                        <div className="text-xs text-gray-500">{dosen.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-teal font-mono">{dosen.prodi}</span>
                  </td>
                  <td className="text-sm font-medium text-gray-700">{dosen.jabatan}</td>
                  <td className="text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Mail size={13} className="text-gray-400" />
                      {dosen.email || '-'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table-actions justify-end">
                      <button 
                        className="action-btn"
                        title="Lihat Detail"
                        onClick={() => setPreviewItem(dosen)}
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="action-btn"
                        title="Edit Dosen"
                        onClick={() => openEditModal(dosen)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        className="action-btn text-rose"
                        title="Hapus Dosen"
                        onClick={() => setDeleteConfirmId(dosen.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredDosen.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-500">
                    Tidak ada data dosen yang sesuai dengan pencarian
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add/Edit */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content modal-lg animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingItem ? 'Edit Data Dosen' : 'Tambah Dosen Baru'}
              </h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="form-group">
                    <label className="required">Nama Lengkap (tanpa gelar)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: Dr. Ahmad Fauzan"
                      value={formData.nama}
                      onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="required">Gelar Akademik</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: S.T., M.T., Ph.D."
                      value={formData.gelar}
                      onChange={(e) => setFormData({ ...formData, gelar: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="form-group">
                    <label className="required">Program Studi</label>
                    <select
                      className="form-control"
                      value={formData.prodi}
                      onChange={(e) => setFormData({ ...formData, prodi: e.target.value })}
                    >
                      {programStudi.map(p => (
                        <option key={p.id} value={p.kode}>{p.kode} - {p.nama}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="required">Jabatan</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: Dosen Tetap / Direktur"
                      value={formData.jabatan}
                      onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Resmi</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="nama@poltekwim.ac.id"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group mb-4">
                  <label>Bidang Keahlian (pisahkan dengan koma)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Jaringan Komputer, Keamanan Siber, Cloud"
                    value={formData.bidangKeahlian}
                    onChange={(e) => setFormData({ ...formData, bidangKeahlian: e.target.value })}
                  />
                </div>

                <div className="form-group mb-4">
                  <label>Biografi Singkat</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    placeholder="Pengalaman mengajar atau latar belakang akademik..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  <Check size={18} />
                  <span>{editingItem ? 'Simpan Perubahan' : 'Simpan Data Dosen'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Preview Dosen */}
      {previewItem && (
        <div className="modal-backdrop">
          <div className="modal-content modal-md animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">Profil Dosen</h3>
              <button className="modal-close" onClick={() => setPreviewItem(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body text-center">
              <div className="w-20 h-20 rounded-full bg-teal-600 text-white font-bold text-2xl flex items-center justify-center mx-auto mb-3">
                {previewItem.nama.charAt(0)}
              </div>
              <h3 className="font-bold text-lg text-gray-900">{previewItem.nama}, {previewItem.gelar}</h3>
              <span className="badge badge-teal my-1">{previewItem.prodi}</span>
              <p className="text-sm font-semibold text-teal-800 mb-2">{previewItem.jabatan}</p>
              <p className="text-xs text-gray-500 mb-4">{previewItem.email}</p>
              
              {previewItem.bio && (
                <div className="bg-gray-50 p-3 rounded-lg text-left text-xs text-gray-600 mb-3">
                  <strong>Biografi:</strong>
                  <p className="mt-1">{previewItem.bio}</p>
                </div>
              )}

              {previewItem.bidangKeahlian && previewItem.bidangKeahlian.length > 0 && (
                <div className="text-left text-xs">
                  <strong className="block mb-1 text-gray-700">Bidang Keahlian:</strong>
                  <div className="flex flex-wrap gap-1">
                    {(Array.isArray(previewItem.bidangKeahlian) ? previewItem.bidangKeahlian : [previewItem.bidangKeahlian]).map((k, i) => (
                      <span key={i} className="bg-teal-50 text-teal-700 px-2 py-0.5 rounded border border-teal-200">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setPreviewItem(null)}>
                Tutup Profil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop">
          <div className="modal-content modal-sm text-center animate-fade-in-down">
            <div className="p-4">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <Trash2 size={24} />
              </div>
              <h3 className="font-bold text-lg mb-1">Hapus Data Dosen?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Data dosen ini akan dihapus secara permanen dari direktori dosen.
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
