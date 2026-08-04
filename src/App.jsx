import { useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AdminDataProvider, useAdminData } from './context/AdminDataContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AdminLayout from './components/AdminLayout'
import SeoHead from './seo/SeoHead'
import { usePageNavigate } from './hooks/usePageNavigate'
import { pageIdFromPath } from './seo/routes'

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

import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminBeritaPage from './pages/admin/AdminBeritaPage'
import AdminGaleriPage from './pages/admin/AdminGaleriPage'
import AdminDosenPage from './pages/admin/AdminDosenPage'
import AdminProdiPage from './pages/admin/AdminProdiPage'
import AdminStatisPage from './pages/admin/AdminStatisPage'
import AdminPengaturanPage from './pages/admin/AdminPengaturanPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function PublicLayout() {
  const onNavigate = usePageNavigate()
  const location = useLocation()
  const activePage = pageIdFromPath(location.pathname)

  return (
    <div className="app-container">
      <SeoHead />
      <Navbar activePage={activePage} onNavigate={onNavigate} />
      <main className="main-content">
        <Outlet context={{ onNavigate }} />
      </main>
      <Footer onNavigate={onNavigate} />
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

function PublicPage({ Page }) {
  const onNavigate = usePageNavigate()
  return <Page onNavigate={onNavigate} />
}

function RequireAdmin({ children }) {
  const { isAdminLoggedIn } = useAdminData()
  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />
  }
  return children
}

function AdminShell() {
  const onNavigate = usePageNavigate()
  const location = useLocation()
  const activePage = pageIdFromPath(location.pathname)

  return (
    <>
      <SeoHead noindex />
      <AdminLayout activePage={activePage} onNavigate={onNavigate}>
        <Outlet />
      </AdminLayout>
    </>
  )
}

function AdminLoginRoute() {
  const onNavigate = usePageNavigate()
  const { isAdminLoggedIn } = useAdminData()
  if (isAdminLoggedIn) {
    return <Navigate to="/admin" replace />
  }
  return (
    <>
      <SeoHead noindex title="Login Admin | POLTEKWIM" />
      <AdminLoginPage onNavigate={onNavigate} />
    </>
  )
}

function AdminPage({ Page }) {
  const onNavigate = usePageNavigate()
  return <Page onNavigate={onNavigate} />
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<PublicPage Page={BerandaPage} />} />
          <Route path="tentang-kami" element={<PublicPage Page={TentangKamiPage} />} />
          <Route path="visi-misi" element={<PublicPage Page={VisiMisiPage} />} />
          <Route path="struktur-organisasi" element={<PublicPage Page={StrukturOrganisasiPage} />} />
          <Route path="prodi" element={<PublicPage Page={ProdiPage} />} />
          <Route path="dosen" element={<PublicPage Page={DosenPage} />} />
          <Route path="pmb" element={<PublicPage Page={PMBPage} />} />
          <Route path="berita" element={<PublicPage Page={BeritaPage} />} />
          <Route path="berita/:id" element={<PublicPage Page={BeritaPage} />} />
          <Route path="berita/:id/:slug" element={<PublicPage Page={BeritaPage} />} />
          <Route path="galeri" element={<PublicPage Page={GaleriPage} />} />
          <Route path="kontak" element={<PublicPage Page={KontakPage} />} />
        </Route>

        <Route path="admin/login" element={<AdminLoginRoute />} />

        <Route
          path="admin"
          element={
            <RequireAdmin>
              <AdminShell />
            </RequireAdmin>
          }
        >
          <Route index element={<AdminPage Page={AdminDashboardPage} />} />
          <Route path="berita" element={<AdminBeritaPage />} />
          <Route path="galeri" element={<AdminGaleriPage />} />
          <Route path="dosen" element={<AdminDosenPage />} />
          <Route path="prodi" element={<AdminProdiPage />} />
          <Route path="statis" element={<AdminStatisPage />} />
          <Route path="pengaturan" element={<AdminPengaturanPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AdminDataProvider>
      <AppRoutes />
    </AdminDataProvider>
  )
}
