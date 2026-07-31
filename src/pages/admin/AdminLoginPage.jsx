import { useState } from 'react'
import { GraduationCap, Lock, User, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react'
import { useAdminData } from '../../context/AdminDataContext'

export default function AdminLoginPage({ onNavigate }) {
  const { loginAdmin } = useAdminData()
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMsg('')
    setLoading(true)

    setTimeout(() => {
      const res = loginAdmin(username, password)
      setLoading(false)
      if (res.success) {
        onNavigate('admin-dashboard')
      } else {
        setErrorMsg(res.message)
      }
    }, 400)
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card animate-fade-in-up">
        <button 
          className="admin-login-back" 
          onClick={() => onNavigate('beranda')}
        >
          <ArrowLeft size={16} />
          <span>Kembali ke Website</span>
        </button>

        <div className="admin-login-header">
          <div className="admin-login-icon">
            <GraduationCap size={32} />
          </div>
          <h2>Panel Admin POLWIM</h2>
          <p>Politeknik Wahdah Islamiyah Makassar</p>
        </div>

        {errorMsg && (
          <div className="admin-alert admin-alert-danger">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label>Username</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="input-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full btn-lg"
            disabled={loading}
          >
            {loading ? 'Memproses...' : 'Masuk ke Panel Admin'}
          </button>
        </form>

        <div className="admin-login-demo-box">
          <div className="flex items-center gap-2 text-teal font-semibold mb-1">
            <ShieldCheck size={16} />
            <span>Kredensial Demo:</span>
          </div>
          <p>Username: <code>admin</code> | Password: <code>admin123</code></p>
        </div>
      </div>
    </div>
  )
}
