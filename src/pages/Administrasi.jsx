import { Link } from 'react-router-dom'

const ITEMS = [
  { title: 'Drawing', desc: 'Indeks gambar dari Drive', to: '/administrasi/drawing' },
  { title: 'CDS', desc: 'Folder nota dinas dan surat', to: '/administrasi/cds' },
  { title: 'Pengajuan kendaraan', desc: 'Dibuat otomatis dari jadwal', to: '/administrasi/pengajuan-kendaraan' },
  { title: 'Menu tambahan', desc: 'Segera hadir', disabled: true }
]

export default function Administrasi() {
  return (
    <>
      <Link className="back" to="/">Beranda</Link>
      <h1 className="page-title">Administrasi</h1>

      <ul className="menu-list">
        {ITEMS.map((it) =>
          it.disabled ? (
            <li key={it.title}>
              <div className="menu-row disabled" style={{ '--bar': 'var(--c-admin)' }}>
                <span className="menu-text">
                  <span className="menu-title">{it.title}</span>
                  <span className="menu-desc">{it.desc}</span>
                </span>
              </div>
            </li>
          ) : (
            <li key={it.title}>
              <Link className="menu-row" to={it.to} style={{ '--bar': 'var(--c-admin)' }}>
                <span className="menu-text">
                  <span className="menu-title">{it.title}</span>
                  <span className="menu-desc">{it.desc}</span>
                </span>
                <span className="chevron" aria-hidden="true" />
              </Link>
            </li>
          )
        )}
      </ul>
    </>
  )
}
