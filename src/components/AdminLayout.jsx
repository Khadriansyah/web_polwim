import { useState } from 'react'
import { 
  LayoutDashboard, 
  Newspaper, 
  Image as ImageIcon, 
  Users, 
  GraduationCap, 
  FileText,
  Settings, 
  LogOut,
  Menu,
  X,
  Globe,
  UserCheck
} from 'lucide-react'
import { useAdminData } from '../context/AdminDataContext'

export default function AdminLayout({ children, activePage, onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { adminUser, logoutAdmin } = useAdminData()

  const menuItems = [
    { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'admin-berita', label: 'Manajemen Berita', icon: Newspaper },
    { id: 'admin-galeri', label: 'Galeri Kegiatan', icon: ImageIcon },
    { id: 'admin-dosen', label: 'Direktori Dosen', icon: Users },
    { id: 'admin-prodi', label: 'Program Studi', icon: GraduationCap },
    { id: 'admin-statis', label: 'Halaman Statis & PMB', icon: FileText },
    { id: 'admin-pengaturan', label: 'Pengaturan Website', icon: Settings },
  ]

  const handleLogout = () => {
    logoutAdmin()
    onNavigate('admin-login')
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="admin-sidebar-header">
          <div className="admin-brand" onClick={() => onNavigate('admin-dashboard')} style={{ cursor: 'pointer' }}>
            <div className="admin-brand-icon">
              <img src="/logo.png" alt="Logo POLTEKWIM" style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
            </div>
            <div className="admin-brand-text">
              <span className="font-bold text-base block leading-tight">POLTEKWIM Admin</span>
              <span className="text-xs opacity-75 font-normal">poltekwim.ac.id</span>
            </div>
          </div>
          <button 
            className="admin-sidebar-toggle-mobile"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-nav">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                className={`admin-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onNavigate(item.id)
                  if (window.innerWidth <= 768) setSidebarOpen(false)
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
        
        <div className="admin-sidebar-footer">
          <button 
            className="admin-nav-item text-teal-light mb-1" 
            onClick={() => onNavigate('beranda')}
          >
            <Globe size={18} />
            <span>Lihat Website</span>
          </button>

          <button 
            className="admin-nav-item text-rose" 
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        {/* Top Header */}
        <header className="admin-header">
          <div className="flex items-center gap-3">
            <button 
              className="admin-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="Toggle Sidebar"
            >
              <Menu size={20} />
            </button>
            <span className="text-sm text-gray-500 hidden sm:inline-block">
              Politeknik Wahdah Islamiyah Makassar — CMS Panel Admin
            </span>
          </div>
          
          <div className="admin-header-right">
            <button 
              className="btn btn-outline btn-sm hidden sm:flex items-center gap-2"
              onClick={() => onNavigate('beranda')}
            >
              <Globe size={15} />
              <span>Ke Sisi Publik</span>
            </button>

            <div className="admin-user-profile">
              <div className="admin-avatar">
                <UserCheck size={18} />
              </div>
              <div className="admin-user-info">
                <span className="admin-user-name">{adminUser?.name || 'Administrator'}</span>
                <span className="admin-user-role">{adminUser?.role || 'Super Admin'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="admin-content-area">
          {children}
        </main>
      </div>
    </div>
  )
}
