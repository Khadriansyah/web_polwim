import { createContext, useContext, useState, useEffect } from 'react'

const AdminDataContext = createContext()

const API_BASE = '/api'

export function AdminDataProvider({ children }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [adminUser, setAdminUser] = useState(null)

  const [beritaList, setBeritaList] = useState([])
  const [dosenList, setDosenList] = useState([])
  const [programStudi, setProgramStudi] = useState([])
  const [galeriAlbum, setGaleriAlbum] = useState([])
  const [pmbInfo, setPmbInfo] = useState({})
  const [halamanStatis, setHalamanStatis] = useState({})
  const [kontakInfo, setKontakInfo] = useState({})
  const [statistikKampus, setStatistikKampus] = useState({})

  // ==========================================
  // FETCH ON MOUNT — Load all data from backend
  // ==========================================

  useEffect(() => {
    fetchBerita()
    fetchDosen()
    fetchProdi()
    fetchGaleri()
    fetchStatis()
    fetchPengaturan()
  }, [])

  const fetchBerita = async () => {
    try {
      const res = await fetch(`${API_BASE}/berita`)
      if (res.ok) setBeritaList(await res.json())
    } catch (err) { console.error('Failed to fetch berita', err) }
  }

  const fetchDosen = async () => {
    try {
      const res = await fetch(`${API_BASE}/dosen`)
      if (res.ok) setDosenList(await res.json())
    } catch (err) { console.error('Failed to fetch dosen', err) }
  }

  const fetchProdi = async () => {
    try {
      const res = await fetch(`${API_BASE}/prodi`)
      if (res.ok) setProgramStudi(await res.json())
    } catch (err) { console.error('Failed to fetch prodi', err) }
  }

  const fetchGaleri = async () => {
    try {
      const res = await fetch(`${API_BASE}/galeri`)
      if (res.ok) setGaleriAlbum(await res.json())
    } catch (err) { console.error('Failed to fetch galeri', err) }
  }

  const fetchStatis = async () => {
    try {
      const res = await fetch(`${API_BASE}/statis`)
      if (res.ok) {
        const data = await res.json()
        // data is { sejarah: '...', visi: '...', misi: [...], tujuan: [...], pmb: {...} }
        setHalamanStatis({
          sejarah: data.sejarah || '',
          visi: data.visi || '',
          misi: Array.isArray(data.misi) ? data.misi : [],
          tujuan: Array.isArray(data.tujuan) ? data.tujuan : []
        })
        if (data.pmb) {
          setPmbInfo(data.pmb)
        }
      }
    } catch (err) { console.error('Failed to fetch statis', err) }
  }

  const fetchPengaturan = async () => {
    try {
      const res = await fetch(`${API_BASE}/pengaturan`)
      if (res.ok) {
        const data = await res.json()
        // Reconstruct kontakInfo from flat key-value store
        const kontak = {
          alamat: data.alamat || '',
          telepon: data.telepon || '',
          whatsapp: data.whatsapp || '',
          email: data.email || '',
          website: data.website || '',
          jamKerja: data.jamKerja || '',
          sosialMedia: typeof data.sosialMedia === 'object' ? data.sosialMedia : {},
          sistemEksternal: Array.isArray(data.sistemEksternal) ? data.sistemEksternal : [],
          koordinat: typeof data.koordinat === 'object' ? data.koordinat : {}
        }
        setKontakInfo(kontak)

        // Reconstruct statistikKampus from statistik_* keys
        const stats = {
          programStudi: parseInt(data.statistik_programStudi) || 0,
          dosen: parseInt(data.statistik_dosen) || 0,
          mahasiswaAktif: parseInt(data.statistik_mahasiswaAktif) || 0,
          lulusan: parseInt(data.statistik_lulusan) || 0,
          akreditasi: data.statistik_akreditasi || '',
          tahunBerdiri: parseInt(data.statistik_tahunBerdiri) || 0
        }
        setStatistikKampus(stats)
      }
    } catch (err) { console.error('Failed to fetch pengaturan', err) }
  }

  // ==========================================
  // Autentikasi
  // ==========================================
  const loginAdmin = (username, password) => {
    if (username === 'admin' && password === 'admin123') {
      setIsAdminLoggedIn(true)
      setAdminUser({ name: 'Administrator', role: 'Super Admin', email: 'admin@polwim.ac.id' })
      return { success: true }
    }
    return { success: false, message: 'Username atau password salah (Gunakan: admin / admin123)' }
  }

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false)
    setAdminUser(null)
  }

  // ==========================================
  // CRUD Berita (already API-connected)
  // ==========================================
  const addBerita = async (item) => {
    try {
      const formData = new FormData()
      formData.append('judul', item.judul || '')
      formData.append('konten', item.konten || '')
      formData.append('kategori', item.kategori || 'Umum')
      formData.append('statusPublish', item.status === 'Publish' ? 'true' : 'false')
      
      if (item.gambarFile) {
        formData.append('gambarFile', item.gambarFile)
      } else if (item.gambar) {
        formData.append('gambar', item.gambar)
      }

      const res = await fetch(`${API_BASE}/berita`, {
        method: 'POST',
        body: formData
      })
      if (res.ok) {
        const newItem = await res.json()
        setBeritaList(prev => [newItem, ...prev])
        return newItem
      }
    } catch (err) { console.error('Failed to add berita', err) }
  }

  const updateBerita = async (id, updatedFields) => {
    try {
      const formData = new FormData()
      if (updatedFields.judul !== undefined) formData.append('judul', updatedFields.judul)
      if (updatedFields.konten !== undefined) formData.append('konten', updatedFields.konten)
      if (updatedFields.kategori !== undefined) formData.append('kategori', updatedFields.kategori)
      if (updatedFields.status !== undefined) {
        formData.append('statusPublish', updatedFields.status === 'Publish' ? 'true' : 'false')
      }

      if (updatedFields.gambarFile) {
        formData.append('gambarFile', updatedFields.gambarFile)
      } else if (updatedFields.gambar !== undefined) {
        formData.append('gambar', updatedFields.gambar)
      }

      const res = await fetch(`${API_BASE}/berita/${id}`, {
        method: 'PUT',
        body: formData
      })
      if (res.ok) {
        const updatedItem = await res.json()
        setBeritaList(prev => prev.map(b => b.id === id ? updatedItem : b))
      }
    } catch (err) { console.error('Failed to update berita', err) }
  }

  const deleteBerita = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/berita/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setBeritaList(prev => prev.filter(b => b.id !== id))
      }
    } catch (err) { console.error('Failed to delete berita', err) }
  }

  // ==========================================
  // CRUD Dosen → API
  // ==========================================
  const addDosen = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/dosen`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      })
      if (res.ok) {
        const newItem = await res.json()
        setDosenList(prev => [...prev, newItem])
        return newItem
      }
    } catch (err) { console.error('Failed to add dosen', err) }
  }

  const updateDosen = async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_BASE}/dosen/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields)
      })
      if (res.ok) {
        const updatedItem = await res.json()
        setDosenList(prev => prev.map(d => d.id === id ? updatedItem : d))
      }
    } catch (err) { console.error('Failed to update dosen', err) }
  }

  const deleteDosen = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/dosen/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setDosenList(prev => prev.filter(d => d.id !== id))
      }
    } catch (err) { console.error('Failed to delete dosen', err) }
  }

  // ==========================================
  // CRUD Galeri → API
  // ==========================================
  const addGaleri = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/galeri`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      })
      if (res.ok) {
        const newItem = await res.json()
        setGaleriAlbum(prev => [newItem, ...prev])
        return newItem
      }
    } catch (err) { console.error('Failed to add galeri', err) }
  }

  const updateGaleri = async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_BASE}/galeri/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields)
      })
      if (res.ok) {
        const updatedItem = await res.json()
        setGaleriAlbum(prev => prev.map(g => g.id === id ? updatedItem : g))
      }
    } catch (err) { console.error('Failed to update galeri', err) }
  }

  const deleteGaleri = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/galeri/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setGaleriAlbum(prev => prev.filter(g => g.id !== id))
      }
    } catch (err) { console.error('Failed to delete galeri', err) }
  }

  // ==========================================
  // CRUD Program Studi → API
  // ==========================================
  const addProdi = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/prodi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      })
      if (res.ok) {
        const newItem = await res.json()
        setProgramStudi(prev => [...prev, newItem])
        return newItem
      }
    } catch (err) { console.error('Failed to add prodi', err) }
  }

  const updateProdi = async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_BASE}/prodi/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields)
      })
      if (res.ok) {
        const updatedItem = await res.json()
        setProgramStudi(prev => prev.map(p => p.id === id ? updatedItem : p))
      }
    } catch (err) { console.error('Failed to update prodi', err) }
  }

  const deleteProdi = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/prodi/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setProgramStudi(prev => prev.filter(p => p.id !== id))
      }
    } catch (err) { console.error('Failed to delete prodi', err) }
  }

  // ==========================================
  // Update Halaman Statis & PMB → API
  // ==========================================
  const updateHalamanStatis = async (newStatis) => {
    try {
      // Update each field as a separate static page
      const updates = []
      if (newStatis.sejarah !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/sejarah`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ judul: 'Sejarah', konten: newStatis.sejarah })
        }))
      }
      if (newStatis.visi !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/visi`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ judul: 'Visi', konten: newStatis.visi })
        }))
      }
      if (newStatis.misi !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/misi`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ judul: 'Misi', konten: newStatis.misi })
        }))
      }
      if (newStatis.tujuan !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/tujuan`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ judul: 'Tujuan', konten: newStatis.tujuan })
        }))
      }

      await Promise.all(updates)
      setHalamanStatis(prev => ({ ...prev, ...newStatis }))
    } catch (err) { console.error('Failed to update halaman statis', err) }
  }

  const updatePmbInfo = async (newPmb) => {
    try {
      const merged = { ...pmbInfo, ...newPmb }
      await fetch(`${API_BASE}/statis/pmb`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul: 'Penerimaan Mahasiswa Baru', konten: merged })
      })
      setPmbInfo(merged)
    } catch (err) { console.error('Failed to update PMB info', err) }
  }

  // ==========================================
  // Update Pengaturan (Kontak & Statistik) → API
  // ==========================================
  const updateKontakInfo = async (newKontak) => {
    try {
      // Flatten nested objects for the key-value store
      const payload = {}
      if (newKontak.alamat !== undefined) payload.alamat = newKontak.alamat
      if (newKontak.telepon !== undefined) payload.telepon = newKontak.telepon
      if (newKontak.whatsapp !== undefined) payload.whatsapp = newKontak.whatsapp
      if (newKontak.email !== undefined) payload.email = newKontak.email
      if (newKontak.website !== undefined) payload.website = newKontak.website
      if (newKontak.jamKerja !== undefined) payload.jamKerja = newKontak.jamKerja
      if (newKontak.sosialMedia !== undefined) payload.sosialMedia = newKontak.sosialMedia
      if (newKontak.sistemEksternal !== undefined) payload.sistemEksternal = newKontak.sistemEksternal
      if (newKontak.koordinat !== undefined) payload.koordinat = newKontak.koordinat

      await fetch(`${API_BASE}/pengaturan`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      setKontakInfo(prev => ({ ...prev, ...newKontak }))
    } catch (err) { console.error('Failed to update kontak info', err) }
  }

  const updateStatistikKampus = async (newStats) => {
    try {
      // Map to statistik_* keys
      const payload = {}
      if (newStats.programStudi !== undefined) payload.statistik_programStudi = String(newStats.programStudi)
      if (newStats.dosen !== undefined) payload.statistik_dosen = String(newStats.dosen)
      if (newStats.mahasiswaAktif !== undefined) payload.statistik_mahasiswaAktif = String(newStats.mahasiswaAktif)
      if (newStats.lulusan !== undefined) payload.statistik_lulusan = String(newStats.lulusan)
      if (newStats.akreditasi !== undefined) payload.statistik_akreditasi = newStats.akreditasi
      if (newStats.tahunBerdiri !== undefined) payload.statistik_tahunBerdiri = String(newStats.tahunBerdiri)

      await fetch(`${API_BASE}/pengaturan`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      setStatistikKampus(prev => ({ ...prev, ...newStats }))
    } catch (err) { console.error('Failed to update statistik kampus', err) }
  }

  return (
    <AdminDataContext.Provider value={{
      isAdminLoggedIn,
      adminUser,
      loginAdmin,
      logoutAdmin,
      
      beritaList,
      addBerita,
      updateBerita,
      deleteBerita,

      dosenList,
      addDosen,
      updateDosen,
      deleteDosen,

      programStudi,
      addProdi,
      updateProdi,
      deleteProdi,

      galeriAlbum,
      addGaleri,
      updateGaleri,
      deleteGaleri,

      pmbInfo,
      updatePmbInfo,

      halamanStatis,
      updateHalamanStatis,

      kontakInfo,
      updateKontakInfo,

      statistikKampus,
      updateStatistikKampus
    }}>
      {children}
    </AdminDataContext.Provider>
  )
}

export function useAdminData() {
  const context = useContext(AdminDataContext)
  if (!context) {
    throw new Error('useAdminData must be used within AdminDataProvider')
  }
  return context
}
