# 🛍️ TOKO ELEKTRONIK - Modern E-Commerce Platform

Platform e-commerce modern untuk toko elektronik dengan desain UI yang menarik dan fungsionalitas lengkap.

![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-ISC-blueviolet)

## ✨ Fitur Utama

- 🔐 **Autentikasi Pengguna** - Login, Registrasi dengan keamanan JWT
- 📱 **Katalog Produk** - Daftar lengkap produk elektronik dengan filter kategori
- 🛒 **Keranjang Belanja** - Tambah, kurangi, hapus produk dengan real-time update
- 💳 **Checkout** - Proses pembelian dengan berbagai metode pembayaran
- 📋 **Riwayat Pesanan** - Pantau status pesanan dan detail transaksi
- 👤 **Profil Pengguna** - Kelola informasi akun dan alamat pengiriman
- 🎨 **Modern UI** - Desain responsif dan user-friendly dengan gradient colors
- 📊 **Real-time Updates** - Sinkronisasi data dengan backend Supabase

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI Library
- **React Router v6** - Client-side routing
- **Context API** - State management
- **Axios** - HTTP client
- **CSS3** - Styling dengan custom properties

### Backend
- **Node.js** - Runtime environment
- **Express.js 4.18.2** - Web framework
- **Supabase (PostgreSQL)** - Database cloud
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📋 Prasyarat

- **Node.js v22.0** atau lebih tinggi
- **npm** atau **yarn**
- Koneksi internet (untuk Supabase)

## 🚀 Instalasi & Setup

### 1️⃣ Backend Setup

```bash
cd backend

# Install dependencies
npm install

# File .env sudah disediakan dengan kredensial Supabase
# Periksa dan pastikan kredensial Supabase benar di .env

# Jalankan server
npm start

# Atau untuk development dengan auto-reload
npm run dev
# Server akan berjalan di http://localhost:5252
```

### 2️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Jalankan development server
npm start

# Aplikasi akan berjalan di http://localhost:3000
```

### 3️⃣ Windows Batch File (Optional)

Jalankan `start-all.bat` untuk memulai backend dan frontend sekaligus:

```bash
start-all.bat
```

## 🗄️ Database Schema

### Tabel Users
```sql
- id (Primary Key)
- username (unique)
- email (unique)
- password (hashed)
- phone
- address
- role (user / admin)
- created_at
```

### Tabel Products
```sql
- id (Primary Key)
- name
- price
- description
- image_url
- category
- brand
- stock
- discount
- created_at
```

### Tabel Orders
```sql
- id (Primary Key)
- order_number (unique)
- user_id (Foreign Key)
- items (JSON)
- total
- status (pending/confirmed/shipped/delivered)
- created_at
```

## 🔑 Akun Demo

**Username:** `admin`  
**Password:** `12345678`

## 📱 Routes Aplikasi

### Public Routes
- `/login` - Halaman login
- `/register` - Halaman registrasi

### Protected Routes
- `/` - Dashboard (Katalog Produk)
- `/product/:id` - Detail Produk
- `/cart` - Keranjang Belanja
- `/checkout` - Proses Pembayaran
- `/orders` - Riwayat Pesanan
- `/profile` - Profil Pengguna

## 🔌 API Endpoints

### Authentication
```
POST /api/register - Registrasi pengguna baru
POST /api/login - Login pengguna
```

### Products
```
GET /api/products - Ambil semua produk
GET /api/products/:id - Ambil detail produk
GET /api/products-categories - Ambil semua kategori
```

### Orders
```
POST /api/orders - Buat pesanan baru (Auth Required)
GET /api/orders - Ambil pesanan user (Auth Required)
GET /api/orders/:id - Ambil detail pesanan (Auth Required)
PUT /api/orders/:id - Update status pesanan (Auth Required)
```

### User
```
GET /api/users/profile - Ambil profil user (Auth Required)
PUT /api/users/profile - Update profil user (Auth Required)
```

## 🎨 Desain & UI

- **Color Scheme:** Purple (#667eea), Violet (#764ba2), Red (#f5576c)
- **Typography:** System fonts untuk performance
- **Responsive:** Mobile-first design dengan breakpoints di 768px
- **Animations:** Smooth transitions dan hover effects
- **Icons:** Emoji-based icons untuk simplicity

## 📦 Produk Sample

Database sudah berisi 12 produk elektronik siap pakai:

1. Smartphone Samsung Galaxy A73 - Rp 4.500.000
2. Laptop Asus VivoBook 15 - Rp 7.999.000
3. Headphone Sony WH-CH720 - Rp 1.299.000
4. Tablet Apple iPad 10th Gen - Rp 5.499.000
5. Smart Watch Garmin Epix - Rp 3.999.000
6. Camera Mirrorless Sony A6400 - Rp 10.999.000
7. Keyboard Mekanis Logitech Pro X - Rp 2.499.000
8. Power Bank Anker 65W - Rp 899.000
9. Speaker JBL Flip 6 - Rp 1.599.000
10. Monitor LG UltraWide 34" - Rp 6.999.000
11. Router ASUS WiFi 6E - Rp 3.299.000
12. SSD Samsung 990 Pro 2TB - Rp 2.799.000

## 🔒 Keamanan

- ✅ Password di-hash dengan bcryptjs
- ✅ JWT token untuk autentikasi
- ✅ Protected routes untuk user yang belum login
- ✅ CORS enabled untuk komunikasi frontend-backend
- ✅ Environment variables untuk kredensial sensitif

## 🚧 Development

### Frontend Development
```bash
# Hot reload enabled
npm start
```

### Backend Development
```bash
# Dengan nodemon (auto-restart)
npm run dev
```

### Build untuk Production
```bash
cd frontend
npm run build
```

## 📞 Troubleshooting

### "Cannot GET /"
**Solusi:** Frontend default route adalah `/login`, buka [http://localhost:3000/login](http://localhost:3000/login)

### "Failed to fetch"
**Solusi:** Pastikan backend running di port 5252

### "Database connection error"
**Solusi:** Periksa kredensial Supabase di file `.env`

### "Invalid token"
**Solusi:** Clear localStorage dan login kembali, token mungkin expired

## 📝 Catatan Penting

- Semua produk menggunakan placeholder image
- Database Supabase harus sudah terdapat tables (users, products, orders)
- JWT token berlaku 24 jam
- Diskon produk dari 0-100% dapat diatur pada tabel products
- Pastikan backend dan frontend berjalan di port yang benar

## 🎯 Langkah Selanjutnya

1. ✅ Setup Supabase database dengan schema
2. ✅ Testing semua workflow
3. Deploy ke production (Vercel, Netlify untuk frontend; Heroku, Railway untuk backend)
4. Integrasi payment gateway (Stripe, Midtrans, dll)
5. Email notification system
6. Admin dashboard
7. Product reviews & ratings
8. SMS notifications

## 📄 Lisensi

ISC

## 👨‍💻 Pengembang

Dibuat dengan ❤️ untuk TOKO ELEKTRONIK

---

**Status:** ✅ Production Ready | **Version:** 1.0.0 | **Last Updated:** April 2, 2026
