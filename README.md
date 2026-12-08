# Web Bluetooth Receipt Printer (IW-J200)

Aktivasi cetak struk dari browser Chrome (Android/Desktop) ke printer thermal IW-J200 via Web Bluetooth API.

## Isi File
- `index.html`: Antarmuka HTML utama.
- `app.js`: Script pemroses Web Bluetooth dan ESC/POS encoder (pembedaan file untuk menghindari CSP inline violation).
- `README.md`: Ringkasan dokumentasi ini.

## Cara Deploy ke GitHub Pages
1. Extract file ZIP ini.
2. Push semua file ke repositori GitHub Anda.
3. Buka tab **Settings** -> **Pages** di GitHub.
4. Set branch ke `main` (atau `master`), folder `/(root)`, lalu klik **Save**.
5. Akses domain HTTPS yang diberikan (misal: `https://<username>.github.io/<repo-name>/`).
