import { useState } from 'react'
import { FileText, Save, CheckCircle2, Target, GraduationCap, HelpCircle, Plus, Trash2 } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminStatisPage() {
  const { halamanStatis, updateHalamanStatis, pmbInfo, updatePmbInfo } = useAdminData()

  const [activeTab, setActiveTab] = useState('sejarah') // 'sejarah' | 'visi-misi' | 'pmb'
  const [showSavedNotification, setShowSavedNotification] = useState(false)

  // Local state forms
  const [sejarahText, setSejarahText] = useState(halamanStatis.sejarah || '')
  const [visiText, setVisiText] = useState(halamanStatis.visi || '')
  const [misiList, setMisiList] = useState(Array.isArray(halamanStatis.misi) ? halamanStatis.misi.join('\n') : '')
  const [tujuanList, setTujuanList] = useState(Array.isArray(halamanStatis.tujuan) ? halamanStatis.tujuan.join('\n') : '')

  const [pmbState, setPmbState] = useState({
    tahunAkademik: pmbInfo.tahunAkademik || '2026/2027',
    gelombang: pmbInfo.gelombang || 'Gelombang II',
    periode: pmbInfo.periode || '1 Agustus — 30 September 2026',
    syaratText: Array.isArray(pmbInfo.syarat) ? pmbInfo.syarat.join('\n') : '',
    faq: pmbInfo.faq || []
  })

  const triggerSaveAlert = () => {
    setShowSavedNotification(true)
    setTimeout(() => setShowSavedNotification(false), 3000)
  }

  const handleSaveSejarah = (e) => {
    e.preventDefault()
    updateHalamanStatis({ sejarah: sejarahText })
    triggerSaveAlert()
  }

  const handleSaveVisiMisi = (e) => {
    e.preventDefault()
    updateHalamanStatis({
      visi: visiText,
      misi: misiList.split('\n').filter(Boolean),
      tujuan: tujuanList.split('\n').filter(Boolean)
    })
    triggerSaveAlert()
  }

  const handleSavePmb = (e) => {
    e.preventDefault()
    updatePmbInfo({
      tahunAkademik: pmbState.tahunAkademik,
      gelombang: pmbState.gelombang,
      periode: pmbState.periode,
      syarat: pmbState.syaratText.split('\n').filter(Boolean),
      faq: pmbState.faq
    })
    triggerSaveAlert()
  }

  const handleFaqChange = (index, field, value) => {
    const updatedFaq = [...pmbState.faq]
    updatedFaq[index] = { ...updatedFaq[index], [field]: value }
    setPmbState({ ...pmbState, faq: updatedFaq })
  }

  const addFaqItem = () => {
    setPmbState({
      ...pmbState,
      faq: [...pmbState.faq, { pertanyaan: 'Pertanyaan baru?', jawaban: 'Jawaban penjelasan...' }]
    })
  }

  const removeFaqItem = (index) => {
    setPmbState({
      ...pmbState,
      faq: pmbState.faq.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manajemen Halaman Statis & PMB</h1>
          <p className="admin-page-subtitle">Edit konten profil kampus, Visi & Misi, serta informasi PMB tanpa koding</p>
        </div>
      </div>

      {showSavedNotification && (
        <div className="admin-alert admin-alert-success flex items-center gap-2 mb-6 animate-fade-in-down">
          <CheckCircle2 size={18} />
          <span>Perubahan konten berhasil disimpan ke sistem!</span>
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs-header mb-6">
        <button 
          className={`admin-tab-btn ${activeTab === 'sejarah' ? 'active' : ''}`}
          onClick={() => setActiveTab('sejarah')}
        >
          <FileText size={16} />
          <span>Profil & Sejarah</span>
        </button>
        <button 
          className={`admin-tab-btn ${activeTab === 'visi-misi' ? 'active' : ''}`}
          onClick={() => setActiveTab('visi-misi')}
        >
          <Target size={16} />
          <span>Visi, Misi & Tujuan</span>
        </button>
        <button 
          className={`admin-tab-btn ${activeTab === 'pmb' ? 'active' : ''}`}
          onClick={() => setActiveTab('pmb')}
        >
          <GraduationCap size={16} />
          <span>Informasi PMB & FAQ</span>
        </button>
      </div>

      {/* Tab 1: Sejarah */}
      {activeTab === 'sejarah' && (
        <form onSubmit={handleSaveSejarah} className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Profil & Sejarah Kampus</h3>
          <p className="text-xs text-gray-500 mb-4">
            Teks ini akan ditampilkan pada halaman "Tentang Kami" publik.
          </p>

          <div className="form-group mb-6">
            <label className="required font-semibold text-sm mb-2 block">Teks Sejarah Institusi</label>
            <textarea
              rows={12}
              className="form-control leading-relaxed text-sm"
              value={sejarahText}
              onChange={(e) => setSejarahText(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              <span>Simpan Perubahan Sejarah</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Visi & Misi */}
      {activeTab === 'visi-misi' && (
        <form onSubmit={handleSaveVisiMisi} className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Visi, Misi & Tujuan Institusi</h3>
          <p className="text-xs text-gray-500 mb-6">
            Kelola Visi utama, daftar poin Misi, dan Tujuan institusi POLTEKWIM.
          </p>

          <div className="form-group mb-6">
            <label className="required font-semibold text-sm mb-2 block">Visi Utama</label>
            <textarea
              rows={3}
              className="form-control text-sm"
              value={visiText}
              onChange={(e) => setVisiText(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-6">
            <label className="required font-semibold text-sm mb-2 block">Poin-poin Misi (Satu poin per baris)</label>
            <textarea
              rows={6}
              className="form-control font-mono text-sm leading-relaxed"
              value={misiList}
              onChange={(e) => setMisiList(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-6">
            <label className="required font-semibold text-sm mb-2 block">Tujuan Institusi (Satu poin per baris)</label>
            <textarea
              rows={5}
              className="form-control font-mono text-sm leading-relaxed"
              value={tujuanList}
              onChange={(e) => setTujuanList(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              <span>Simpan Visi & Misi</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 3: PMB Info */}
      {activeTab === 'pmb' && (
        <form onSubmit={handleSavePmb} className="admin-card p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Informasi PMB & Pertanyaan Umum (FAQ)</h3>
          <p className="text-xs text-gray-500 mb-6">
            Perbarui periode pendaftaran mahasiswa baru dan pertanyaan yang sering diajukan.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="form-group">
              <label className="required">Tahun Akademik</label>
              <input
                type="text"
                className="form-control"
                value={pmbState.tahunAkademik}
                onChange={(e) => setPmbState({ ...pmbState, tahunAkademik: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="required">Nama Gelombang</label>
              <input
                type="text"
                className="form-control"
                value={pmbState.gelombang}
                onChange={(e) => setPmbState({ ...pmbState, gelombang: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="required">Periode Pendaftaran</label>
              <input
                type="text"
                className="form-control"
                value={pmbState.periode}
                onChange={(e) => setPmbState({ ...pmbState, periode: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group mb-6">
            <label className="required font-semibold text-sm mb-2 block">Persyaratan Pendaftaran (Satu per baris)</label>
            <textarea
              rows={6}
              className="form-control font-mono text-sm leading-relaxed"
              value={pmbState.syaratText}
              onChange={(e) => setPmbState({ ...pmbState, syaratText: e.target.value })}
              required
            />
          </div>

          {/* FAQ List */}
          <div className="border-t border-gray-200 pt-6 mt-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-base text-gray-900 flex items-center gap-2">
                <HelpCircle size={18} className="text-teal" />
                Daftar FAQ (Pertanyaan yang Sering Diajukan)
              </h4>
              <button 
                type="button" 
                className="btn btn-outline btn-xs flex items-center gap-1"
                onClick={addFaqItem}
              >
                <Plus size={14} />
                <span>Tambah FAQ</span>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              {pmbState.faq.map((item, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-teal-800">FAQ #{idx + 1}</span>
                    <button
                      type="button"
                      className="action-btn text-rose"
                      onClick={() => removeFaqItem(idx)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="form-group mb-2">
                    <input
                      type="text"
                      className="form-control text-sm font-semibold mb-2"
                      placeholder="Pertanyaan..."
                      value={item.pertanyaan}
                      onChange={(e) => handleFaqChange(idx, 'pertanyaan', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      rows={2}
                      className="form-control text-xs"
                      placeholder="Jawaban..."
                      value={item.jawaban}
                      onChange={(e) => handleFaqChange(idx, 'jawaban', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              <span>Simpan Informasi PMB</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
