import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const MENUS = [
  {
    key: 'administrasi',
    title: 'Administrasi',
    desc: 'Drawing, CDS, dan pengajuan kendaraan',
    to: '/administrasi',
    color: 'var(--c-admin)'
  },
  {
    key: 'cfill',
    title: 'Pemeliharaan peralatan',
    desc: 'C-Fill: isi checksheet pemeliharaan',
    href: '/cfill/',
    color: 'var(--c-maint)'
  },
  {
    key: 'fars',
    title: 'Refreshment SOP',
    desc: 'FARS: soal harian dan ujian bulanan',
    href: '/fars/',
    color: 'var(--c-sop)'
  }
]

export default function Home() {
  const { user } = useAuth()
  const firstName = (user?.displayName || '').split(' ')[0]

  return (
    <>
      <h1 className="page-title">Halo{firstName ? `, ${firstName}` : ''}</h1>
      <p className="page-sub">Pilih pekerjaan yang mau dibuka.</p>

      <ul className="menu-list">
        {MENUS.map((m) => (
          <li key={m.key}>
            {m.to ? (
              <Link className="menu-row" to={m.to} style={{ '--bar': m.color }}>
                <RowBody title={m.title} desc={m.desc} />
              </Link>
            ) : (
              <a className="menu-row" href={m.href} style={{ '--bar': m.color }}>
                <RowBody title={m.title} desc={m.desc} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

function RowBody({ title, desc }) {
  return (
    <>
      <span className="menu-text">
        <span className="menu-title">{title}</span>
        <span className="menu-desc">{desc}</span>
      </span>
      <span className="chevron" aria-hidden="true" />
    </>
  )
}
