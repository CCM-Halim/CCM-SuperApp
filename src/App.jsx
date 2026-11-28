import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import Login from './pages/Login'
import Home from './pages/Home'
import Administrasi from './pages/Administrasi'
import ComingSoon from './pages/ComingSoon'
import Shell from './components/Shell'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="center-msg">Memuat...</div>
  if (!user) return <Navigate to="/login" replace />
  return <Shell>{children}</Shell>
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><Home /></Protected>} />
      <Route path="/administrasi" element={<Protected><Administrasi /></Protected>} />
      <Route
        path="/administrasi/drawing"
        element={<Protected><ComingSoon title="Drawing" note="Indeks gambar dari Drive C-Fill akan tampil di sini." /></Protected>}
      />
      <Route
        path="/administrasi/cds"
        element={<Protected><ComingSoon title="CDS" note="Folder nota dinas dan surat akan tampil di sini." /></Protected>}
      />
      <Route
        path="/administrasi/pengajuan-kendaraan"
        element={<Protected><ComingSoon title="Pengajuan kendaraan" note="Pengajuan dibuat otomatis begitu jadwal baru terdeteksi." /></Protected>}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
