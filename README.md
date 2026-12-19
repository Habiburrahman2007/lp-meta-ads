# Portofolio Web

Website portofolio berbasis React dan Vite untuk menampilkan profil, portofolio proyek, pengalaman profesional, serta FAQ dan formulir konsultasi.

## Fitur

- Galeri proyek dengan detail proyek berbasis route/modal.
- Animasi menggunakan GSAP dan smooth scrolling dengan Lenis.
- FAQ dan formulir konsultasi.
- Tampilan responsif.

## Prasyarat

- Node.js 22 atau lebih baru
- npm 10 atau lebih baru

## Menjalankan proyek

```bash
npm install
npm run dev
```

## Build dan preview

```bash
npm run build
npm run preview
```

Hasil build tersedia di folder `dist/`.

## Struktur utama

```text
.
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── projectDetails/
│   └── utils/
├── index.html
├── tailwind.config.js
└── vite.config.js
```

Informasi kartu portofolio ada di `src/data/projectMeta.js`. Detail proyek berada di `src/projectDetails/`, sedangkan komponen halaman utama berada di `src/components/`.
