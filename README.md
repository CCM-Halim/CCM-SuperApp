# CCM SuperApp

Pintu depan untuk tiga pekerjaan, dengan satu login Google:

| Menu | Isi | Alamat |
|---|---|---|
| Administrasi | Drawing, CDS, Pengajuan kendaraan, Menu tambahan | `/administrasi` |
| Pemeliharaan peralatan | C-Fill (app terpisah, repo sendiri) | `/cfill/` |
| Refreshment SOP | FARS (app terpisah, repo `ROSOT`) | `/fars/` |

Halaman Drawing, CDS, dan Pengajuan kendaraan masih placeholder (langkah 2 dan 3).

## Cara kerja satu login

Tiga app dibuka dari satu domain (mis. `superapp.domain.com`), jadi browser
menyimpan sesi login Firebase yang sama untuk semuanya. `vercel.json` hanya
meneruskan `/cfill` ke `c-fill.vercel.app` dan `/fars` ke `farsystem.vercel.app`.
Repo C-Fill dan FARS tidak diganti dan tidak ada repo baru untuk keduanya.

## Setup repo ini

1. Isi `src/lib/firebase.js` dengan config Firebase project FARS.
2. Firebase Console > Authentication > Sign-in method: aktifkan Google.
3. Authentication > Settings > Authorized domains: tambahkan domain SuperApp.
4. Aktifkan Google Drive API di Google Cloud project yang sama.
5. `npm install`, lalu `npm run dev`.
6. Deploy ke Vercel sebagai project baru, pasang domain SuperApp.

## Perubahan yang perlu di repo C-Fill dan FARS (dikirim terpisah)

Supaya kedua app bisa berjalan di bawah `/cfill` dan `/fars`:

- Base path: `homepage` di `package.json` (CRA) atau `base` di `vite.config.js` (Vite).
- Router diberi basename yang sama.
- `vercel.json` di masing-masing repo: rewrite `/cfill/(.*)` (atau `/fars/(.*)`)
  ke `/$1`, supaya alamat aslinya tetap bisa dibuka.
- Login memakai Firebase project dan Google provider yang sama dengan repo ini.
- C-Fill: token Drive dibaca dari `localStorage` kunci `ccm_google_token`
  (berlaku sekitar 55 menit), atau minta ulang lewat Google sign-in.

Untuk mengerjakannya, saya butuh `package.json`, `vite.config.js` atau konfigurasi
build, file router utama, `vercel.json`, dan file login dari kedua repo.
