import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

// C-Fill dan FARS memakai <a> biasa (bukan NavLink): keduanya app terpisah
// yang disajikan lewat rewrite di /cfill dan /fars, jadi harus load halaman penuh.
export default function Shell({ children }) {
  const { user, logout } = useAuth()

  return (
    <div className="shell">
      <header className="topbar">
        <span className="brand">CCM SuperApp</span>
        <button className="link-btn" onClick={logout} title={user?.email || ''}>
          Keluar
        </button>
      </header>

      <main className="content">{children}</main>

      <nav className="bottom-nav" aria-label="Menu utama">
        <NavLink to="/" end>Beranda</NavLink>
        <NavLink to="/administrasi">Administrasi</NavLink>
        <a href="/cfill/">C-Fill</a>
        <a href="/fars/">FARS</a>
      </nav>
    </div>
  )
}
