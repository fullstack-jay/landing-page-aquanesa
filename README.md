# PT Aquanesa Solusi Lingkungan — Landing Page (HTML, CSS & JavaScript Murni)

Website landing page resmi untuk **PT Aquanesa Solusi Lingkungan (Aquanesa)** yang dibangun menggunakan **HTML, CSS, dan Vanilla JavaScript murni** — tanpa Node.js, tanpa Next.js, dan tanpa proses *build*. Siap langsung diunggah ke *shared hosting* (cPanel / DirectAdmin / FTP) tanpa SSH.

---

## 📁 Struktur File

```text
landing-page-aquanesa/
├── index.html                   # Halaman utama lengkap (responsif desktop & mobile)
├── css/
│   └── style.css                # Stylesheet CSS murni (token warna, layout, & media queries)
├── js/
│   └── main.js                  # JavaScript murni (menu hamburger mobile, tab proyek, & filter dokumentasi)
├── img/                         # 48 aset gambar (.webp) dengan path relatif
└── aquanesa-shared-hosting.zip  # Paket ZIP siap upload & extract di cPanel File Manager
```

---

## 🚀 Cara Upload ke Shared Hosting (cPanel / FTP)

1. Login ke **cPanel** → buka **File Manager** → masuk ke folder **`public_html`**.
2. Upload file **`aquanesa-shared-hosting.zip`**, lalu klik kanan → **Extract** *(atau upload langsung `index.html`, `css/`, `js/`, dan `img/` via FTP)*.
3. Website langsung aktif tanpa konfigurasi tambahan.
