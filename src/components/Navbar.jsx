import { useState, useEffect } from 'react'
import {
  Home, Info, Target, Users, BookOpen, GraduationCap,
  Newspaper, Image, Phone, Menu, X, ChevronDown,
  ExternalLink
} from 'lucide-react'

const navItems = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  {
    id: 'tentang', label: 'Tentang', icon: Info, hasDropdown: true,
    children: [
      { id: 'tentang-kami', label: 'Tentang Kami' },
      { id: 'visi-misi', label: 'Visi & Misi' },
      { id: 'struktur-organisasi', label: 'Struktur Organisasi' },
    ]
  },
  { id: 'prodi', label: 'Program Studi', icon: BookOpen },
  { id: 'pmb', label: 'PMB', icon: GraduationCap },
  { id: 'berita', label: 'Berita', icon: Newspaper },
  { id: 'galeri', label: 'Galeri', icon: Image },
  { id: 'dosen', label: 'Dosen', icon: Users },
  { id: 'kontak', label: 'Kontak', icon: Phone },
]

export default function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(null)
  }, [activePage])

  const handleNav = (id) => {
    onNavigate(id)
    setMobileOpen(false)
    setDropdownOpen(null)
  }

  const isActive = (item) => {
    if (item.children) {
      return item.children.some(c => c.id === activePage)
    }
    return item.id === activePage
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <button className="navbar-logo" onClick={() => handleNav('beranda')}>
            <div className="navbar-logo-icon">
              <img src="/logo.png" alt="Logo POLTEKWIM" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div className="navbar-logo-text">
              <span className="navbar-logo-name">POLTEKWIM</span>
              <span className="navbar-logo-sub">Politeknik Wahdah Islamiyah</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <ul className="navbar-menu">
            {navItems.map(item => (
              <li
                key={item.id}
                className={`navbar-item ${isActive(item) ? 'active' : ''} ${item.hasDropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => item.hasDropdown && setDropdownOpen(item.id)}
                onMouseLeave={() => item.hasDropdown && setDropdownOpen(null)}
              >
                <button
                  className="navbar-link"
                  onClick={() => !item.hasDropdown && handleNav(item.id)}
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown size={14} className={`dropdown-arrow ${dropdownOpen === item.id ? 'open' : ''}`} />}
                </button>

                {item.hasDropdown && dropdownOpen === item.id && (
                  <ul className="navbar-dropdown animate-fade-in-down">
                    {item.children.map(child => (
                      <li key={child.id}>
                        <button
                          className={`dropdown-link ${activePage === child.id ? 'active' : ''}`}
                          onClick={() => handleNav(child.id)}
                        >
                          {child.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* CTA + Mobile Toggle */}
          <div className="navbar-actions">
            <a href="https://pmb.uwais.ac.id" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm navbar-cta">
              Daftar PMB <ExternalLink size={14} />
            </a>
            <button className="navbar-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-menu animate-slide-left" onClick={e => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <div className="navbar-logo-icon">
                <img src="/logo.png" alt="Logo POLTEKWIM" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <span className="font-semibold">POLTEKWIM</span>
              <button className="mobile-menu-close" onClick={() => setMobileOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <ul className="mobile-menu-list">
              {navItems.map(item => (
                <li key={item.id}>
                  {item.hasDropdown ? (
                    <>
                      <button
                        className="mobile-menu-link mobile-menu-parent"
                        onClick={() => setDropdownOpen(dropdownOpen === item.id ? null : item.id)}
                      >
                        <item.icon size={18} />
                        {item.label}
                        <ChevronDown size={14} className={`dropdown-arrow ${dropdownOpen === item.id ? 'open' : ''}`} />
                      </button>
                      {dropdownOpen === item.id && (
                        <ul className="mobile-submenu">
                          {item.children.map(child => (
                            <li key={child.id}>
                              <button
                                className={`mobile-menu-link mobile-sub-link ${activePage === child.id ? 'active' : ''}`}
                                onClick={() => handleNav(child.id)}
                              >
                                {child.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <button
                      className={`mobile-menu-link ${activePage === item.id ? 'active' : ''}`}
                      onClick={() => handleNav(item.id)}
                    >
                      <item.icon size={18} />
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <div className="mobile-menu-footer">
              <a href="https://pmb.uwais.ac.id" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg" style={{width: '100%', justifyContent: 'center', textAlign: 'center'}}>
                Daftar PMB Sekarang <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          height: var(--navbar-height);
          transition: all var(--transition-base);
          background: transparent;
        }

        .navbar-scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 1px 20px rgba(0, 0, 0, 0.06);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          gap: var(--space-4);
        }

        /* Logo */
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          text-decoration: none;
          color: inherit;
          flex-shrink: 0;
        }

        .navbar-logo-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .navbar-logo-text {
          display: flex;
          flex-direction: column;
        }

        .navbar-logo-name {
          font-size: var(--font-size-lg);
          font-weight: 800;
          color: var(--teal-700);
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .navbar-scrolled .navbar-logo-name {
          color: var(--teal-700);
        }

        .navbar-logo-sub {
          font-size: 0.65rem;
          color: var(--gray-500);
          font-weight: 500;
          letter-spacing: 0.02em;
        }

        /* Menu */
        .navbar-menu {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }

        .navbar-item {
          position: relative;
        }

        .navbar-link {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: var(--space-2) var(--space-3);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--gray-700);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .navbar-link:hover {
          color: var(--teal-600);
          background: var(--teal-50);
        }

        .navbar-item.active .navbar-link {
          color: var(--teal-600);
          font-weight: 600;
        }

        .dropdown-arrow {
          transition: transform var(--transition-fast);
        }

        .dropdown-arrow.open {
          transform: rotate(180deg);
        }

        /* Dropdown */
        .navbar-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 200px;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          border: 1px solid var(--gray-100);
          padding: var(--space-2);
          z-index: 50;
        }

        .dropdown-link {
          display: block;
          width: 100%;
          text-align: left;
          padding: var(--space-2) var(--space-3);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--gray-600);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .dropdown-link:hover,
        .dropdown-link.active {
          background: var(--teal-50);
          color: var(--teal-700);
        }

        /* Actions */
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          flex-shrink: 0;
        }

        .navbar-toggle {
          display: none;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          color: var(--gray-700);
          transition: all var(--transition-fast);
        }

        .navbar-toggle:hover {
          background: var(--gray-100);
        }

        /* Mobile Overlay */
        .mobile-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 200;
          animation: fadeIn 0.2s ease;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 300px;
          max-width: 85vw;
          background: white;
          z-index: 201;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }

        .mobile-menu-header {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4) var(--space-5);
          border-bottom: 1px solid var(--gray-100);
        }

        .mobile-menu-close {
          margin-left: auto;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          color: var(--gray-500);
        }

        .mobile-menu-list {
          flex: 1;
          padding: var(--space-3);
        }

        .mobile-menu-link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          width: 100%;
          text-align: left;
          padding: var(--space-3) var(--space-4);
          font-size: var(--font-size-base);
          font-weight: 500;
          color: var(--gray-700);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .mobile-menu-link:hover,
        .mobile-menu-link.active {
          background: var(--teal-50);
          color: var(--teal-700);
        }

        .mobile-menu-parent {
          justify-content: flex-start;
        }

        .mobile-menu-parent .dropdown-arrow {
          margin-left: auto;
        }

        .mobile-submenu {
          padding-left: var(--space-8);
        }

        .mobile-sub-link {
          font-size: var(--font-size-sm);
          padding: var(--space-2) var(--space-4);
        }

        .mobile-menu-footer {
          padding: var(--space-4) var(--space-5);
          border-top: 1px solid var(--gray-100);
        }

        @media (max-width: 1024px) {
          .navbar-menu { display: none; }
          .navbar-cta { display: none; }
          .navbar-toggle { display: flex; }
        }
      `}</style>
    </>
  )
}
