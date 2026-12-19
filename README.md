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

## Data yang masih perlu dilengkapi

Semua teks dalam `[KURUNG SIKU]` di `js/data.js` adalah data yang belum ada (tahun, IPK, organisasi, proyek, sertifikat). Selain itu:

- File CV: `CV-Isna-Inun-Wulan-Sari.pdf` di folder utama
- Link LinkedIn (`PROFILE.linkedin`)
- Logo Unila & logo organisasi (`img/`)
- Screenshot proyek (`WORKS`)
- Link dokumen & sertifikat yang masih `"#"`

## Cara edit

1. **Isi konten** → buka `js/data.js`, ganti teks di dalam tanda kutip.
2. **Foto profil** → sudah terpasang di `img/isna-photo.png`. Mau ganti? Timpa file itu dengan foto baru (nama sama).
3. **Screenshot proyek** → simpan di `img/`, lalu isi `image` dan `link` (demo / GitHub) di `WORKS`.
4. **Warna** → ubah variabel di bagian `:root` paling atas `css/style.css` (`--blue` = warna utama).
5. **Nomor WhatsApp** → `whatsapp` di `PROFILE`, format `62812xxxx` (tanpa `+`, tanpa `0`).

`data.js` wajib dimuat sebelum `main.js` (sudah diatur di `index.html`).

## Menjalankan

- Lokal: buka `index.html` langsung di browser, atau pakai ekstensi **Live Server** di VS Code.
- Online gratis: upload folder ke **Netlify** (drag & drop di app.netlify.com/drop), **Vercel**, atau **GitHub Pages**.
