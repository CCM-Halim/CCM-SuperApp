import { initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged
} from 'firebase/auth'

// TODO: isi dengan config Firebase project yang SAMA dengan FARS
// (Firebase Console > Project Settings > Your apps > SDK config).
// Project yang sama dibutuhkan supaya satu login berlaku di semua app.
const firebaseConfig = {
  apiKey: 'TODO',
  authDomain: 'TODO.firebaseapp.com',
  projectId: 'TODO',
  storageBucket: 'TODO.appspot.com',
  messagingSenderId: 'TODO',
  appId: 'TODO'
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

// Scope Drive supaya token login juga bisa dipakai menampilkan
// Drawing dan CDS (dan dibaca C-Fill kalau mau).
const provider = new GoogleAuthProvider()
provider.addScope('https://www.googleapis.com/auth/drive.readonly')
provider.setCustomParameters({ prompt: 'select_account' })

// Token Google disimpan di localStorage (bukan sessionStorage) supaya
// bisa dibaca app lain di domain yang sama (/cfill, /fars). Masa berlaku
// token Google sekitar 1 jam, jadi disimpan dengan batas waktu.
const TOKEN_KEY = 'ccm_google_token'

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, provider)
  const credential = GoogleAuthProvider.credentialFromResult(result)
  if (credential?.accessToken) {
    localStorage.setItem(
      TOKEN_KEY,
      JSON.stringify({ token: credential.accessToken, exp: Date.now() + 55 * 60 * 1000 })
    )
  }
  return result.user
}

export function getGoogleAccessToken() {
  try {
    const raw = localStorage.getItem(TOKEN_KEY)
    if (!raw) return null
    const { token, exp } = JSON.parse(raw)
    return Date.now() < exp ? token : null
  } catch {
    return null
  }
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  return fbSignOut(auth)
}

export function watchAuthState(callback) {
  return onAuthStateChanged(auth, callback)
}
