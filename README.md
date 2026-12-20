# UI Templates Collection

Koleksi *open-source* UI Templates siap pakai karya **Muhammad Ilham Setiawan** ([lamcodes.my.id](https://lamcodes.my.id)).

Setiap template berdiri mandiri (*self-contained*), dibangun dengan **Semantic HTML5**, **Modern CSS3** (`:root` custom properties, Grid, Flexbox, Container Queries), dan **Pure Vanilla JS** — tanpa framework, tanpa bundler, dan tanpa CDN library eksternal — lengkap dengan spesifikasi design system (`DESIGN.md`).

---

## Katalog Template

| No | Nama Template | Kategori | Preview | Design System |
| :-: | :--- | :--- | :---: | :---: |
| — | *Belum ada template* | — | — | — |

---

## Struktur Repositori

```text
ui-templates/
├── README.md                  # Katalog seluruh template
├── LICENSE                    # Lisensi MIT
├── index.html                 # Halaman indeks katalog statis
└── NN-<slug-template>/
    ├── index.html             # Markup semantik & aksesibel
    ├── style.css              # Design tokens (:root) & styling responsif
    ├── script.js              # Interaksi DOM ringan & scroll-reveal
    ├── preview.webp           # Screenshot pratinjau (< 150 KB)
    └── DESIGN.md              # Dokumentasi sistem desain template
```

---

## Cara Menjalankan Lokal

Karena seluruh template bersifat statis tanpa build step:

1. Clone repositori ini.
2. Buka langsung `index.html` atau `NN-<slug-template>/index.html` melalui local server (misalnya VS Code Live Server atau `npx serve .`).

---

## Deployment (Vercel)

Repositori ini cukup di-deploy **1 kali** di Vercel dengan **Framework Preset: `Other`** (tanpa build command dan tanpa output directory).

Setiap folder template otomatis dapat diakses lewat subpath masing-masing:

- Katalog utama: `https://<domain-vercel>/`
- Template spesifik: `https://<domain-vercel>/01-<slug-template>/`

---

## Lisensi

Open-source untuk keperluan belajar, referensi, maupun penggunaan proyek.
