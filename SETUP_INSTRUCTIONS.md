# 📖 Panduan Setup Lengkap TOKO ELEKTRONIK

Ikuti langkah-langkah berikut untuk setup project TOKO ELEKTRONIK di komputer Anda.

## 📋 Prerequisites

Sebelum memulai, pastikan sistem Anda memiliki:

- ✅ **Node.js v22.0+** - [Download](https://nodejs.org/)
- ✅ **npm** (biasanya sudah include dengan Node.js)
- ✅ Koneksi Internet (untuk Supabase)
- ✅ Code Editor (VS Code, Sublime, dll)

### Cek Instalasi Node.js

```bash
node --version
npm --version
```

## 🚀 Setup Backend

### Step 1: Install Dependencies Backend

```bash
cd backend
npm install
```

Proses ini akan mengdownload semua package yang diperlukan.

### Step 2: Verifikasi Konfigurasi Supabase

File `.env` sudah disiapkan dengan kredensial Supabase:

```
SUPABASE_URL=https://aqeylrurxbimfvqpsnqj.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5252
NODE_ENV=development
```

**⚠️ PENTING:** Di production, ubah `JWT_SECRET` dengan nilai yang aman!

### Step 3: Jalankan Backend

```bash
# Opsi 1: Development mode (dengan auto-reload)
npm run dev

# Opsi 2: Production mode
npm start
```

Backend akan berjalan di: `http://localhost:5252`

```bash
curl http://localhost:5252/api/health
# Response: {"status":"OK","timestamp":"..."}
```

## 🎨 Setup Frontend

### Step 1: Install Dependencies Frontend

```bash
cd frontend
npm install
```

### Step 2: Jalankan Frontend

```bash
npm start
```

Frontend akan berjalan di: `http://localhost:3000`

Browser akan otomatis membuka aplikasi.

## ⚙️ Konfigurasi Supabase

Project sudah menggunakan Supabase dengan URL dan API Key yang valid. Untuk setup manual:

1. Buat akun di [supabase.com](https://supabase.com)
2. Buat project baru
3. Jalankan SQL dari `backend/database.sql` di SQL Editor
4. Copy URL dan Anon Key ke file `.env`

## 🖥️ Menjalankan Kedua Server Sekaligus

### Windows

```bash
start-all.bat
```

Script ini akan membuka 2 terminal untuk backend dan frontend.

### Mac/Linux

```bash
chmod +x start-all.sh
./start-all.sh
```

## 🔑 Login Demo

Setelah semua berjalan, buka aplikasi di [http://localhost:3000](http://localhost:3000)

**Akun Demo:**
- **Username:** `admin`
- **Password:** `12345678`

## 📝 Build untuk Production

### Frontend Build

```bash
cd frontend
npm run build
```

Output akan tersimpan di folder `build/`. File ini siap untuk di-deploy.

## 🐛 Troubleshooting

### Error: "npm: command not found"
**Solusi:** Install Node.js dari [nodejs.org](https://nodejs.org/)

### Error: "EADDRINUSE: address already in use :::5252"
**Solusi:** Port 5252 sudah digunakan. Ubah PORT di `.env` atau tutup aplikasi lain yang menggunakan port tersebut.

### Error: "Cannot connect to Supabase"
**Solusi:** 
- Cek kredensial di `.env`
- Pastikan koneksi internet aktif
- Verifikasi Supabase project sudah terbuat

### Error: "Cannot GET /"
**Solusi:** Frontend route default adalah `/login`, buka [http://localhost:3000/login](http://localhost:3000/login)

### Error: "Failed to fetch from backend"
**Solusi:** Pastikan backend berjalan di port 5252. Cek dengan: `curl http://localhost:5252/api/health`

## 📁 Struktur Folder

```
TOKOELEKTRONIK/
├── backend/                 # Backend API
│   ├── server.js           # Main Express server
│   ├── supabase.js         # Supabase config
│   ├── database.sql        # DB schema
│   ├── package.json
│   ├── .env               # Konfigurasi
│   └── README.md
│
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── context/       # State management
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── README.md
│
├── start-all.bat          # Windows launcher
├── start-all.sh           # Mac/Linux launcher
└── README.md              # Project README
```

## 🧪 Testing Workflow

### Test Login

1. Buka [http://localhost:3000/login](http://localhost:3000/login)
2. Login dengan:
   - Username: `admin`
   - Password: `12345678`

### Test Product Browsing

1. Setelah login, pilih produk di dashboard
2. Klik produk untuk lihat detail
3. Gunakan filter dan search

### Test Shopping

1. Klik tombol "Tambah ke Keranjang"
2. Buka halaman Cart `/cart`
3. Ubah quantity lalu checkout

### Test Order

1. Di checkout, pilih metode pembayaran
2. Klik "Pesan Sekarang"
3. Buka `/orders` untuk lihat order history

## 🚀 Deployment

### Frontend - Vercel/Netlify

```bash
cd frontend
npm run build
# Upload folder 'build/' ke Vercel/Netlify
```

### Backend - Heroku/Railway

```bash
# Pastikan environment variables sudah di-set
heroku config:set SUPABASE_URL=...
heroku config:set SUPABASE_KEY=...
```

## 📞 Support

Jika ada masalah:

1. Cek file `.env` sudah benar
2. Pastikan backend & frontend berjalan
3. Clear browser cache (Ctrl+Shift+Delete)
4. Buka DevTools (F12) untuk lihat error

## ✅ Checklist Setup

- [ ] Node.js terinstall (v22+)
- [ ] Backend dependencies terinstall
- [ ] Frontend dependencies terinstall
- [ ] Backend berjalan di port 5252
- [ ] Frontend berjalan di port 3000
- [ ] Bisa login dengan akun demo
- [ ] Bisa browse produk
- [ ] Bisa add to cart
- [ ] Bisa checkout
- [ ] Bisa lihat order history

---

**Selamat! Anda siap untuk menggunakan TOKO ELEKTRONIK** 🎉

Untuk pertanyaan lebih lanjut, cek dokumentasi di [README.md](README.md)
