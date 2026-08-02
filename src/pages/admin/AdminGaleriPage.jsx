import { useState } from 'react'
import { Plus, Search, Edit2, Trash2, Eye, X, Image as ImageIcon, Check, Film } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminGaleriPage() {
  const { galeriAlbum, addGaleri, updateGaleri, deleteGaleri } = useAdminData()

  const [searchTerm, setSearchTerm] = useState('')

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  const [previewAlbum, setPreviewAlbum] = useState(null)

  // Form State
  const [formData, setFormData] = useState({
    judul: '',
    deskripsi: '',
    tanggal: new Date().toISOString().split('T')[0],
    cover: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    photos: [
      { id: 1, caption: 'Dokumentasi kegiatan 1' },
      { id: 2, caption: 'Dokumentasi kegiatan 2' }
    ]
  })

  const openCreateModal = () => {
    setEditingItem(null)
    setFormData({
      judul: '',
      deskripsi: '',
      tanggal: new Date().toISOString().split('T')[0],
      cover: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
      photos: [
        { id: 1, caption: 'Dokumentasi kegiatan 1' },
        { id: 2, caption: 'Dokumentasi kegiatan 2' }
      ]
    })
    setIsModalOpen(true)
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setFormData({
      judul: item.judul || '',
      deskripsi: item.deskripsi || '',
      tanggal: item.tanggal || '',
      cover: item.cover || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
      photos: item.photos ? [...item.photos] : [{ id: 1, caption: 'Dokumentasi kegiatan' }]
    })
    setIsModalOpen(true)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.judul.trim()) return

    if (editingItem) {
      updateGaleri(editingItem.id, formData)
    } else {
      addGaleri(formData)
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    deleteGaleri(id)
    setDeleteConfirmId(null)
  }

  const handlePhotoCaptionChange = (index, value) => {
    const updatedPhotos = [...formData.photos]
    updatedPhotos[index] = { ...updatedPhotos[index], caption: value }
    setFormData({ ...formData, photos: updatedPhotos })
  }

  const addPhotoField = () => {
    setFormData({
      ...formData,
      photos: [...formData.photos, { id: Date.now(), caption: `Foto ${formData.photos.length + 1}` }]
    })
  }

  const removePhotoField = (index) => {
    if (formData.photos.length <= 1) return
    const updatedPhotos = formData.photos.filter((_, i) => i !== index)
    setFormData({ ...formData, photos: updatedPhotos })
  }

  const filteredAlbum = galeriAlbum.filter(g =>
    g.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.deskripsi.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manajemen Galeri Kegiatan</h1>
          <p className="admin-page-subtitle">Kelola album foto dan video dokumentasi kegiatan POLTEKWIM</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          <span>Tambah Album Galeri</span>
        </button>
      </div>

      <div className="admin-card mb-6">
        <div className="admin-card-toolbar">
          <div className="search-box flex-1">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Cari album galeri..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Album Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredAlbum.map((album) => (
          <div key={album.id} className="admin-card overflow-hidden flex flex-col">
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              <img 
                src={album.cover || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80'} 
                alt={album.judul}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80'
                }}
              />
              <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                <ImageIcon size={12} />
                {album.jumlahFoto || album.photos?.length || 0} Foto
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs text-gray-500 block mb-1">{album.tanggal}</span>
                <h3 className="font-bold text-base text-gray-900 mb-2 line-clamp-1">{album.judul}</h3>
                <p className="text-xs text-gray-600 line-clamp-2 mb-4">{album.deskripsi}</p>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <button 
                  className="btn btn-outline btn-xs flex items-center gap-1"
                  onClick={() => setPreviewAlbum(album)}
                >
                  <Eye size={14} />
                  <span>Lihat Album</span>
                </button>
                
                <div className="flex items-center gap-1">
                  <button 
                    className="action-btn"
                    title="Edit Album"
                    onClick={() => openEditModal(album)}
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    className="action-btn text-rose"
                    title="Hapus Album"
                    onClick={() => setDeleteConfirmId(album.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAlbum.length === 0 && (
        <div className="admin-card text-center py-12 text-gray-500">
          Tidak ada album galeri ditemukan
        </div>
      )}

      {/* Modal Form Add/Edit */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content modal-lg animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingItem ? 'Edit Album Galeri' : 'Tambah Album Galeri'}
              </h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="form-group mb-4">
                  <label className="required">Judul Album / Kegiatan</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Wisuda Angkatan V POLTEKWIM"
                    value={formData.judul}
                    onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="form-group">
                    <label className="required">Tanggal Kegiatan</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.tanggal}
                      onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>URL Gambar Sampul (Cover)</label>
                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://example.com/cover.jpg"
                      value={formData.cover}
                      onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group mb-4">
                  <label className="required">Deskripsi Kegiatan</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    placeholder="Jelaskan secara singkat mengenai kegiatan ini..."
                    value={formData.deskripsi}
                    onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                    required
                  />
                </div>

                {/* Sub-item photos list */}
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-sm text-gray-800">Daftar Foto dalam Album</h4>
                    <button 
                      type="button" 
                      className="btn btn-outline btn-xs flex items-center gap-1"
                      onClick={addPhotoField}
                    >
                      <Plus size={14} />
                      <span>Tambah Item Foto</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {formData.photos.map((photo, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="text-xs font-mono text-gray-500 w-6">#{index + 1}</span>
                        <input
                          type="text"
                          className="form-control text-sm flex-1"
                          placeholder="Caption foto..."
                          value={photo.caption}
                          onChange={(e) => handlePhotoCaptionChange(index, e.target.value)}
                        />
                        {formData.photos.length > 1 && (
                          <button
                            type="button"
                            className="action-btn text-rose"
                            onClick={() => removePhotoField(index)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  <Check size={18} />
                  <span>{editingItem ? 'Simpan Perubahan' : 'Simpan Album'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Preview */}
      {previewAlbum && (
        <div className="modal-backdrop">
          <div className="modal-content modal-lg animate-fade-in-down">
            <div className="modal-header">
              <h3 className="modal-title">{previewAlbum.judul}</h3>
              <button className="modal-close" onClick={() => setPreviewAlbum(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p className="text-xs text-gray-500 mb-2">{previewAlbum.tanggal}</p>
              <p className="text-sm text-gray-700 mb-4">{previewAlbum.deskripsi}</p>
              
              <h4 className="font-semibold text-sm mb-3">Foto Album ({previewAlbum.photos?.length || 0})</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {previewAlbum.photos?.map((p, idx) => (
                  <div key={idx} className="bg-gray-100 rounded p-2 text-center">
                    <div className="h-28 bg-teal-800/10 rounded flex items-center justify-center mb-2">
                      <ImageIcon size={32} className="text-teal-600 opacity-60" />
                    </div>
                    <span className="text-xs font-medium text-gray-700 block line-clamp-1">{p.caption}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setPreviewAlbum(null)}>
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop">
          <div className="modal-content modal-sm text-center animate-fade-in-down">
            <div className="p-4">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <Trash2 size={24} />
              </div>
              <h3 className="font-bold text-lg mb-1">Hapus Album Galeri?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Album ini beserta foto di dalamnya akan dihapus dari sistem.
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
