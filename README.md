# Ruang Publik

**Informasi · Edukasi · Publik**

Ruang Publik merupakan proyek pengembangan website informasi publik dan literasi digital yang bertujuan membantu masyarakat memahami informasi, layanan publik, serta keamanan dalam menggunakan teknologi digital.

Proyek ini dikembangkan sebagai simulasi dan portofolio pembelajaran di bidang pengembangan web.

## Fitur

- **Beranda:** Menampilkan informasi dan artikel pilihan.
- **Berita:** Menampilkan artikel dengan fitur pencarian, filter kategori, dan pengurutan.
- **Literasi Digital:** Menyediakan materi edukasi mengenai keamanan, privasi, dan teknologi digital.
- **Layanan:** Menampilkan panduan simulasi akses layanan publik.
- **Detail Artikel:** Menampilkan isi artikel berdasarkan data dari database.
- **Pengumuman:** Menampilkan informasi dan pemberitahuan.

## Teknologi

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL

## Struktur Proyek

```text
ruang-publik/
├── public/
├── server/
│   ├── db.js
│   ├── index.js
│   └── package.json
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── README.md
```

## Cara Menjalankan

### 1. Clone Repository

```bash
git clone https://github.com/ZAMSzy/ruang-publik.git
cd ruang-publik
```

### 2. Install Dependencies Frontend

```bash
npm install
```

### 3. Install Dependencies Backend

```bash
cd server
npm install
```

### 4. Konfigurasi Database

Buat database PostgreSQL bernama `ruang_publik`.

Buat file `.env` di dalam folder `server` dengan konfigurasi berikut:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ruang_publik
DB_USER=postgres
DB_PASSWORD=password_postgresql
```

Sesuaikan konfigurasi dengan PostgreSQL yang digunakan.

**Catatan:** Struktur tabel dan data awal perlu disiapkan sebelum menjalankan aplikasi.

### 5. Jalankan Backend

Dari folder `server`:

```bash
node index.js
```

Backend berjalan pada:

`http://localhost:3000`

### 6. Jalankan Frontend

Buka terminal baru dari folder utama proyek:

```bash
npm run dev
```

Frontend berjalan pada:

`http://localhost:5173`

## Status Proyek

Proyek ini dikembangkan secara bertahap sebagai sarana pembelajaran dan pengembangan portofolio.

## Pengembang

**ZAMSzy**

GitHub: https://github.com/ZAMSzy