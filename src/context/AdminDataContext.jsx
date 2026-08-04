import { createContext, useContext, useState, useEffect } from 'react'

const AdminDataContext = createContext()

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export function AdminDataProvider({ children }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [adminUser, setAdminUser] = useState(null)
  const [authToken, setAuthToken] = useState(null)

  const [beritaList, setBeritaList] = useState([])
  const [dosenList, setDosenList] = useState([])
  const [programStudi, setProgramStudi] = useState([])
  const [galeriAlbum, setGaleriAlbum] = useState([])
  const [pmbInfo, setPmbInfo] = useState({})
  const [halamanStatis, setHalamanStatis] = useState({})
  const [kontakInfo, setKontakInfo] = useState({})
  const [statistikKampus, setStatistikKampus] = useState({})

  // ==========================================
  // Helper: get auth headers for protected requests
  // ==========================================
  const getAuthHeaders = (contentType) => {
    const headers = {}
    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`
    }
    if (contentType) {
      headers['Content-Type'] = contentType
    }
    return headers
  }

  // ==========================================
  // Restore session from localStorage on mount
  // ==========================================
  useEffect(() => {
    const savedToken = localStorage.getItem('poltekwim_token')
    const savedUser = localStorage.getItem('poltekwim_user')
    if (savedToken && savedUser) {
      try {
        setAuthToken(savedToken)
        setAdminUser(JSON.parse(savedUser))
        setIsAdminLoggedIn(true)
      } catch {
        localStorage.removeItem('poltekwim_token')
        localStorage.removeItem('poltekwim_user')
      }
    }
  }, [])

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

        // Reconstruct statistikKampus from statistik_* keys with fallback to DB counts
        const prodiCount = data.statistik_programStudi !== undefined && data.statistik_programStudi !== ''
          ? parseInt(data.statistik_programStudi)
          : (programStudi.length || 3)

        const dosenCount = data.statistik_dosen !== undefined && data.statistik_dosen !== ''
          ? parseInt(data.statistik_dosen)
          : (dosenList.length || 17)

        const totalMahasiswa = data.statistik_mahasiswaAktif !== undefined && data.statistik_mahasiswaAktif !== ''
          ? parseInt(data.statistik_mahasiswaAktif)
          : (programStudi.reduce((acc, p) => acc + (p.jumlahMahasiswa || 0), 0) || 295)

        const totalLulusan = data.statistik_lulusan !== undefined && data.statistik_lulusan !== ''
          ? parseInt(data.statistik_lulusan)
          : 0

        const stats = {
          programStudi: isNaN(prodiCount) ? 3 : prodiCount,
          dosen: isNaN(dosenCount) ? 17 : dosenCount,
          mahasiswaAktif: isNaN(totalMahasiswa) ? 295 : totalMahasiswa,
          lulusan: isNaN(totalLulusan) ? 0 : totalLulusan,
          akreditasi: data.statistik_akreditasi || 'Baik',
          tahunBerdiri: parseInt(data.statistik_tahunBerdiri) || 2025
        }
        setStatistikKampus(stats)
      }
    } catch (err) { console.error('Failed to fetch pengaturan', err) }
  }

  // ==========================================
  // Autentikasi — via Backend API
  // ==========================================
  const loginAdmin = async (username, password) => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()

      if (res.ok && data.success) {
        setAuthToken(data.token)
        setAdminUser(data.user)
        setIsAdminLoggedIn(true)
        localStorage.setItem('poltekwim_token', data.token)
        localStorage.setItem('poltekwim_user', JSON.stringify(data.user))
        return { success: true }
      }

      return { success: false, message: data.error || 'Login gagal.' }
    } catch (err) {
      console.error('Login error:', err)
      return { success: false, message: 'Tidak dapat terhubung ke server.' }
    }
  }

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false)
    setAdminUser(null)
    setAuthToken(null)
    localStorage.removeItem('poltekwim_token')
    localStorage.removeItem('poltekwim_user')
  }

  const changePassword = async (currentPassword, newPassword) => {
    try {
      const res = await fetch(`${API_BASE}/auth/change-password`, {
        method: 'POST',
        headers: getAuthHeaders('application/json'),
        body: JSON.stringify({ currentPassword, newPassword })
      })
      const data = await res.json()

      if (res.ok && data.success) {
        return { success: true, message: data.message }
      }

      return { success: false, message: data.error || 'Gagal mengubah password.' }
    } catch (err) {
      console.error('Change password error:', err)
      return { success: false, message: 'Tidak dapat terhubung ke server.' }
    }
  }

  // ==========================================
  // CRUD Berita (API-connected + auth)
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
        headers: getAuthHeaders(),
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
        headers: getAuthHeaders(),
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
      const res = await fetch(`${API_BASE}/berita/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })
      if (res.ok) {
        setBeritaList(prev => prev.filter(b => b.id !== id))
      }
    } catch (err) { console.error('Failed to delete berita', err) }
  }

  // ==========================================
  // CRUD Dosen → API + auth
  // ==========================================
  const addDosen = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/dosen`, {
        method: 'POST',
        headers: getAuthHeaders('application/json'),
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
        headers: getAuthHeaders('application/json'),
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
      const res = await fetch(`${API_BASE}/dosen/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })
      if (res.ok) {
        setDosenList(prev => prev.filter(d => d.id !== id))
      }
    } catch (err) { console.error('Failed to delete dosen', err) }
  }

  // ==========================================
  // CRUD Galeri → API + auth
  // ==========================================
  const addGaleri = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/galeri`, {
        method: 'POST',
        headers: getAuthHeaders('application/json'),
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
        headers: getAuthHeaders('application/json'),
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
      const res = await fetch(`${API_BASE}/galeri/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })
      if (res.ok) {
        setGaleriAlbum(prev => prev.filter(g => g.id !== id))
      }
    } catch (err) { console.error('Failed to delete galeri', err) }
  }

  // ==========================================
  // CRUD Program Studi → API + auth
  // ==========================================
  const addProdi = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/prodi`, {
        method: 'POST',
        headers: getAuthHeaders('application/json'),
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
        headers: getAuthHeaders('application/json'),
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
      const res = await fetch(`${API_BASE}/prodi/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })
      if (res.ok) {
        setProgramStudi(prev => prev.filter(p => p.id !== id))
      }
    } catch (err) { console.error('Failed to delete prodi', err) }
  }

  // ==========================================
  // Update Halaman Statis & PMB → API + auth
  // ==========================================
  const updateHalamanStatis = async (newStatis) => {
    try {
      // Update each field as a separate static page
      const updates = []
      if (newStatis.sejarah !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/sejarah`, {
          method: 'PUT',
          headers: getAuthHeaders('application/json'),
          body: JSON.stringify({ judul: 'Sejarah', konten: newStatis.sejarah })
        }))
      }
      if (newStatis.visi !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/visi`, {
          method: 'PUT',
          headers: getAuthHeaders('application/json'),
          body: JSON.stringify({ judul: 'Visi', konten: newStatis.visi })
        }))
      }
      if (newStatis.misi !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/misi`, {
          method: 'PUT',
          headers: getAuthHeaders('application/json'),
          body: JSON.stringify({ judul: 'Misi', konten: newStatis.misi })
        }))
      }
      if (newStatis.tujuan !== undefined) {
        updates.push(fetch(`${API_BASE}/statis/tujuan`, {
          method: 'PUT',
          headers: getAuthHeaders('application/json'),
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
        headers: getAuthHeaders('application/json'),
        body: JSON.stringify({ judul: 'Penerimaan Mahasiswa Baru', konten: merged })
      })
      setPmbInfo(merged)
    } catch (err) { console.error('Failed to update PMB info', err) }
  }

  // ==========================================
  // Update Pengaturan (Kontak & Statistik) → API + auth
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
        headers: getAuthHeaders('application/json'),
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
        headers: getAuthHeaders('application/json'),
        body: JSON.stringify(payload)
      })
      setStatistikKampus(prev => ({ ...prev, ...newStats }))
    } catch (err) { console.error('Failed to update statistik kampus', err) }
  }

  // Dynamic statistics calculation from programStudi & dosenList:
  const computedTotalMahasiswa = Array.isArray(programStudi) && programStudi.length > 0
    ? programStudi.reduce((sum, p) => sum + (Number(p.jumlahMahasiswa) || 0), 0)
    : (statistikKampus.mahasiswaAktif || 0);

  const computedTotalProdi = Array.isArray(programStudi) && programStudi.length > 0
    ? programStudi.length
    : (statistikKampus.programStudi || 3);

  const effectiveStatistikKampus = {
    ...statistikKampus,
    programStudi: computedTotalProdi,
    mahasiswaAktif: computedTotalMahasiswa
  };

  return (
    <AdminDataContext.Provider value={{
      isAdminLoggedIn,
      adminUser,
      loginAdmin,
      logoutAdmin,
      changePassword,
      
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

      statistikKampus: effectiveStatistikKampus,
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
