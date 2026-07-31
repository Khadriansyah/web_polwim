import { useState, useEffect } from 'react'
import { AdminDataProvider, useAdminData } from './context/AdminDataContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AdminLayout from './components/AdminLayout'

// Public Pages
import BerandaPage from './pages/BerandaPage'
import TentangKamiPage from './pages/TentangKamiPage'
import VisiMisiPage from './pages/VisiMisiPage'
import StrukturOrganisasiPage from './pages/StrukturOrganisasiPage'
import ProdiPage from './pages/ProdiPage'
import DosenPage from './pages/DosenPage'
import PMBPage from './pages/PMBPage'
import BeritaPage from './pages/BeritaPage'
import GaleriPage from './pages/GaleriPage'
import KontakPage from './pages/KontakPage'

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminBeritaPage from './pages/admin/AdminBeritaPage'
import AdminGaleriPage from './pages/admin/AdminGaleriPage'
import AdminDosenPage from './pages/admin/AdminDosenPage'
import AdminProdiPage from './pages/admin/AdminProdiPage'
import AdminStatisPage from './pages/admin/AdminStatisPage'
import AdminPengaturanPage from './pages/admin/AdminPengaturanPage'

function MainContent() {
  const [activePage, setActivePage] = useState('beranda')
  const { isAdminLoggedIn } = useAdminData()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [activePage])

  const handleNavigate = (pageId) => {
    setActivePage(pageId)
  }

  // Apakah sedang di rute Admin?
  const isAdminRoute = activePage.startsWith('admin-')

  const renderAdminPage = () => {
    switch (activePage) {
      case 'admin-login':
        return <AdminLoginPage onNavigate={handleNavigate} />
      case 'admin-dashboard':
        return <AdminDashboardPage onNavigate={handleNavigate} />
      case 'admin-berita':
        return <AdminBeritaPage />
      case 'admin-galeri':
        return <AdminGaleriPage />
      case 'admin-dosen':
        return <AdminDosenPage />
      case 'admin-prodi':
        return <AdminProdiPage />
      case 'admin-statis':
        return <AdminStatisPage />
      case 'admin-pengaturan':
        return <AdminPengaturanPage />
      default:
        return <AdminDashboardPage onNavigate={handleNavigate} />
    }
  }

  const renderPublicPage = () => {
    switch (activePage) {
      case 'beranda':
        return <BerandaPage onNavigate={handleNavigate} />
      case 'tentang-kami':
        return <TentangKamiPage onNavigate={handleNavigate} />
      case 'visi-misi':
        return <VisiMisiPage onNavigate={handleNavigate} />
      case 'struktur-organisasi':
        return <StrukturOrganisasiPage onNavigate={handleNavigate} />
      case 'prodi':
        return <ProdiPage onNavigate={handleNavigate} />
      case 'dosen':
        return <DosenPage onNavigate={handleNavigate} />
      case 'pmb':
        return <PMBPage onNavigate={handleNavigate} />
      case 'berita':
        return <BeritaPage onNavigate={handleNavigate} />
      case 'galeri':
        return <GaleriPage onNavigate={handleNavigate} />
      case 'kontak':
        return <KontakPage onNavigate={handleNavigate} />
      default:
        return <BerandaPage onNavigate={handleNavigate} />
    }
  }

  // Jika mencoba akses admin tapi belum login
  if (isAdminRoute && activePage !== 'admin-login' && !isAdminLoggedIn) {
    return <AdminLoginPage onNavigate={handleNavigate} />
  }

  // Mode Admin Layout (jika sudah login dan bukan halaman login murni)
  if (isAdminRoute && activePage !== 'admin-login') {
    return (
      <AdminLayout activePage={activePage} onNavigate={handleNavigate}>
        {renderAdminPage()}
      </AdminLayout>
    )
  }

  // Mode Login Admin Murni
  if (activePage === 'admin-login') {
    return <AdminLoginPage onNavigate={handleNavigate} />
  }

  // Mode Publik
  return (
    <div className="app-container">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      
      <main className="main-content">
        {renderPublicPage()}
      </main>
      
      <Footer onNavigate={handleNavigate} />
      
      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        
        .main-content {
          flex: 1;
        }
      `}</style>
    </div>
  )
}

export default function App() {
  return (
    <AdminDataProvider>
      <MainContent />
    </AdminDataProvider>
  )
}
