# Portfolio — Isna Inun Wulan Sari

Website portfolio statis (HTML + CSS + JavaScript murni, tanpa framework dan tanpa build).

## Struktur folder

```
portfolio/
├── index.html      → struktur halaman (markup)
├── css/
│   └── style.css   → semua tampilan: warna, ukuran, layout, responsive
├── js/
│   ├── data.js     → SEMUA ISI WEBSITE (profil, skill, pengalaman, proyek, prestasi, terjemahan ID)
│   └── main.js     → logika: render konten, tab, modal, timeline, badge, jam, form WhatsApp
└── img/            → taruh foto, logo, dan screenshot proyek di sini
```

## Cara edit

1. **Isi konten** → buka `js/data.js`, ganti teks di dalam tanda kutip.
2. **Foto profil** → simpan `img/foto.png` (PNG tanpa background paling bagus), lalu isi `photo: "img/foto.png"`.
3. **Screenshot proyek** → simpan di `img/`, lalu isi `image` dan `link` (demo / GitHub) di `WORKS`.
4. **Warna** → ubah variabel di bagian `:root` paling atas `css/style.css` (`--blue` = warna utama).
5. **Nomor WhatsApp** → `whatsapp` di `PROFILE`, format `62812xxxx` (tanpa `+`, tanpa `0`).

`data.js` wajib dimuat sebelum `main.js` (sudah diatur di `index.html`).

## Menjalankan

- Lokal: buka `index.html` langsung di browser, atau pakai ekstensi **Live Server** di VS Code.
- Online gratis: upload folder ke **Netlify** (drag & drop di app.netlify.com/drop), **Vercel**, atau **GitHub Pages**.
