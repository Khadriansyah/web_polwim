import { useState, useEffect } from 'react'
import { Plus, Search, Edit2, Trash2, Eye, X, Newspaper, Check, Filter, Upload, ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'
import { kategoriBerita } from '../../data/mockData'

const resolveImageUrl = (url) => {
  if (!url) return ''
  return url
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return dateStr
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  } catch {
    return dateStr
  }
}

export default function AdminBeritaPage() {
  const { beritaList, addBerita, updateBerita, deleteBerita } = useAdminData()

  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('Semua')

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, categoryFilter])

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null) // null = Create Mode
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  const [previewItem, setPreviewItem] = useState(null)

  // Form State
  const [formData, setFormData] = useState({
    judul: '',
    kategori: 'Akademik',
    tanggal: new Date().toISOString().split('T')[0],
    penulis: 'Admin POLTEKWIM',
    ringkasan: '',
    konten: '',
    gambar: '',
    gambarFile: null,
    gambarPreview: '',
    status: 'Publish'
  })
  const [isDragging, setIsDragging] = useState(false)

  const openCreateModal = () => {
    setEditingItem(null)
    setFormData({
      judul: '',
      kategori: 'Akademik',
      tanggal: new Date().toISOString().split('T')[0],
      penulis: 'Admin POLTEKWIM',
      ringkasan: '',
      konten: '',
      gambar: '',
      gambarFile: null,
      gambarPreview: '',
      status: 'Publish'
    })
    setIsModalOpen(true)
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    // Build preview URL for existing image
    let existingPreview = item.gambar || ''
    setFormData({
      judul: item.judul || '',
      kategori: item.kategori || 'Akademik',
      tanggal: item.tanggal || '',
      penulis: item.penulis || 'Admin POLTEKWIM',
      ringkasan: item.ringkasan || '',
      konten: item.konten || item.ringkasan || '',
      gambar: item.gambar || '',
      gambarFile: null,
      gambarPreview: existingPreview,
      status: item.status || 'Publish'
    })
    setIsModalOpen(true)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.judul.trim()) return

    if (editingItem) {
      updateBerita(editingItem.id, formData)
    } else {
      addBerita(formData)
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    deleteBerita(id)
    setDeleteConfirmId(null)
  }

  const filteredBerita = beritaList.filter(b => {
    const matchSearch = b.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        b.ringkasan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        b.kategori.toLowerCase().includes(searchTerm.toLowerCase())
    const matchCategory = categoryFilter === 'Semua' || b.kategori === categoryFilter
    return matchSearch && matchCategory
  })

  // Pagination calculation
  const totalPages = Math.ceil(filteredBerita.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, filteredBerita.length)
  const currentBeritaList = filteredBerita.slice(startIndex, endIndex)

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manajemen Berita & Pengumuman</h1>
          <p className="admin-page-subtitle">Buat, edit, dan kelola artikel berita kampus POLTEKWIM</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          <span>Tambah Berita Baru</span>
        </button>
      </div>

      <div className="admin-card">
        {/* Toolbar */}
        <div className="admin-card-toolbar flex-wrap gap-3">
          <div className="search-box flex-1">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Cari berita berdasarkan judul/kategori..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-500" />
            <select 
              className="form-control text-sm select-auto"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {kategoriBerita.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: '45%' }}>Judul Berita</th>
                <th style={{ width: '15%' }}>Kategori</th>
                <th style={{ width: '14%' }}>Tanggal</th>
                <th style={{ width: '12%' }}>Penulis</th>
                <th style={{ width: '10%' }}>Status</th>
                <th style={{ width: '14%', textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {currentBeritaList.map((berita) => (
                <tr key={berita.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="admin-berita-thumb flex-shrink-0">
                        {berita.gambar ? (
                          <img 
                            src={resolveImageUrl(berita.gambar)} 
                            alt="" 
                            className="admin-berita-img"
                            onError={(e) => { e.target.style.display = 'none' }}
                          />
                        ) : (
                          <div className="admin-berita-placeholder">
                            <Newspaper size={20} />
                          </div>
                        )}
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div className="font-semibold text-sm text-gray-900 line-clamp-1" title={berita.judul}>{berita.judul}</div>
                        <div className="text-xs text-gray-500 line-clamp-1 mt-0.5" title={berita.ringkasan}>{berita.ringkasan}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-teal">{berita.kategori}</span>
                  </td>
                  <td className="text-sm text-gray-600 font-medium">{formatDate(berita.tanggal)}</td>
                  <td className="text-sm text-gray-600">{berita.penulis || 'Admin'}</td>
                  <td>
                    <span className={`badge ${berita.status === 'Draft' ? 'badge-amber' : 'badge-emerald'}`}>
                      {berita.status || 'Publish'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table-actions justify-end">
                      <button 
                        className="action-btn" 
                        title="Lihat Preview"
                        onClick={() => setPreviewItem(berita)}
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="action-btn" 
                        title="Edit"
                        onClick={() => openEditModal(berita)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        className="action-btn text-rose" 
                        title="Hapus"
                        onClick={() => setDeleteConfirmId(berita.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredBerita.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    Tidak ada berita yang sesuai dengan pencarian
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {filteredBerita.length > 0 && (
          <div className="admin-table-pagination flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="text-gray-500 text-xs sm:text-sm">
              Menampilkan <span className="font-semibold text-gray-800">{startIndex + 1}</span> - <span className="font-semibold text-gray-800">{endIndex}</span> dari <span className="font-semibold text-gray-800">{filteredBerita.length}</span> berita
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  className="admin-pagination-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  title="Halaman Sebelumnya"
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`admin-pagination-btn ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  className="admin-pagination-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  title="Halaman Selanjutnya"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content modal-lg animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingItem ? 'Edit Berita' : 'Tambah Berita Baru'}
              </h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="form-group mb-4">
                  <label className="required">Judul Berita</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Masukkan judul berita utama"
                    value={formData.judul}
                    onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="form-group">
                    <label className="required">Kategori</label>
                    <select
                      className="form-control"
                      value={formData.kategori}
                      onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    >
                      <option value="Akademik">Akademik</option>
                      <option value="Kemahasiswaan">Kemahasiswaan</option>
                      <option value="Pengumuman">Pengumuman</option>
                      <option value="Prestasi">Prestasi</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="required">Tanggal</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.tanggal}
                      onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Status Publikasi</label>
                    <select
                      className="form-control"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="Publish">Publish</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div className="form-group mb-4">
                  <label>Gambar Thumbnail</label>
                  
                  {/* Image Preview */}
                  {formData.gambarPreview && (
                    <div style={{
                      position: 'relative',
                      marginBottom: '12px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '2px solid #e2e8f0'
                    }}>
                      <img 
                        src={formData.gambarPreview} 
                        alt="Preview" 
                        style={{
                          width: '100%',
                          height: '200px',
                          objectFit: 'cover',
                          display: 'block'
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (formData.gambarPreview && formData.gambarFile) {
                            URL.revokeObjectURL(formData.gambarPreview)
                          }
                          setFormData({ ...formData, gambar: '', gambarFile: null, gambarPreview: '' })
                        }}
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: 'rgba(239, 68, 68, 0.9)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '50%',
                          width: '28px',
                          height: '28px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          backdropFilter: 'blur(4px)'
                        }}
                      >
                        <X size={14} />
                      </button>
                      {formData.gambarFile && (
                        <div style={{
                          position: 'absolute',
                          bottom: '0',
                          left: '0',
                          right: '0',
                          padding: '8px 12px',
                          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                          color: 'white',
                          fontSize: '12px',
                          display: 'flex',
                          justifyContent: 'space-between'
                        }}>
                          <span>{formData.gambarFile.name}</span>
                          <span>{(formData.gambarFile.size / 1024).toFixed(1)} KB</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Dropzone */}
                  {!formData.gambarPreview && (
                    <div
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault()
                        setIsDragging(false)
                        const file = e.dataTransfer.files[0]
                        if (file && file.type.startsWith('image/')) {
                          setFormData({
                            ...formData,
                            gambarFile: file,
                            gambarPreview: URL.createObjectURL(file),
                            gambar: ''
                          })
                        }
                      }}
                      onClick={() => document.getElementById('gambar-file-input').click()}
                      style={{
                        border: `2px dashed ${isDragging ? '#3b82f6' : '#cbd5e1'}`,
                        borderRadius: '12px',
                        padding: '32px 16px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        background: isDragging ? 'rgba(59, 130, 246, 0.05)' : 'rgba(248, 250, 252, 0.5)'
                      }}
                    >
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px'
                      }}>
                        <Upload size={22} style={{ color: '#3b82f6' }} />
                      </div>
                      <p style={{ fontSize: '14px', fontWeight: '500', color: '#334155', marginBottom: '4px' }}>
                        Klik untuk pilih gambar atau drag & drop di sini
                      </p>
                      <p style={{ fontSize: '12px', color: '#94a3b8' }}>
                        JPG, PNG, GIF, WebP • Maksimal 5MB
                      </p>
                    </div>
                  )}

                  <input
                    id="gambar-file-input"
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files[0]
                      if (file) {
                        setFormData({
                          ...formData,
                          gambarFile: file,
                          gambarPreview: URL.createObjectURL(file),
                          gambar: ''
                        })
                      }
                      e.target.value = '' // Reset so same file can be selected again
                    }}
                  />
                </div>

                <div className="form-group mb-4">
                  <label className="required">Ringkasan Singkat</label>
                  <textarea
                    rows={2}
                    className="form-control"
                    placeholder="Tuliskan ringkasan singkat berita (1-2 kalimat)"
                    value={formData.ringkasan}
                    onChange={(e) => setFormData({ ...formData, ringkasan: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="required">Isi Berita Lengkap</label>
                  <textarea
                    rows={6}
                    className="form-control"
                    placeholder="Tuliskan konten berita lengkap di sini..."
                    value={formData.konten}
                    onChange={(e) => setFormData({ ...formData, konten: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-outline" 
                  onClick={() => setIsModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  <Check size={18} />
                  <span>{editingItem ? 'Simpan Perubahan' : 'Terbitkan Berita'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Preview */}
      {previewItem && (
        <div className="modal-backdrop">
          <div className="modal-content modal-lg animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">Preview Artikel Berita</h3>
              <button className="modal-close" onClick={() => setPreviewItem(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <span className="badge badge-teal mb-2">{previewItem.kategori}</span>
              <h2 className="text-xl font-bold text-gray-900 mb-2">{previewItem.judul}</h2>
              <div className="text-xs text-gray-500 mb-4">{previewItem.tanggal} • Oleh {previewItem.penulis || 'Admin'}</div>
              {previewItem.gambar && (
                <img src={resolveImageUrl(previewItem.gambar)} alt="" className="w-full h-64 object-cover rounded-lg mb-4" />
              )}
              <p className="font-semibold text-gray-700 mb-3">{previewItem.ringkasan}</p>
              <div className="text-gray-600 whitespace-pre-line leading-relaxed text-sm">
                {previewItem.konten || previewItem.ringkasan}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setPreviewItem(null)}>
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Confirm Delete */}
      {deleteConfirmId && (
        <div className="modal-backdrop">
          <div className="modal-content modal-sm text-center animate-fade-in-down">
            <div className="p-4">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <Trash2 size={24} />
              </div>
              <h3 className="font-bold text-lg mb-1">Hapus Berita Ini?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Tindakan ini tidak dapat dibatalkan. Artikel berita akan dihapus secara permanen.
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
