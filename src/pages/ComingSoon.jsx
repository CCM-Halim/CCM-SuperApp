import { Link } from 'react-router-dom'

export default function ComingSoon({ title, note }) {
  return (
    <>
      <Link className="back" to="/administrasi">Administrasi</Link>
      <h1 className="page-title">{title}</h1>
      <p className="page-sub">{note}</p>
      <p className="page-sub">Halaman ini sedang disiapkan.</p>
    </>
  )
}
