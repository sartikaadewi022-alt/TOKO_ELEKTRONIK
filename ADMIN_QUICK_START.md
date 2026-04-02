# 🚀 Admin Panel - Quick Start Guide

## Langkah-Langkah Mengakses Admin Panel

### 1. Login Sebagai Admin

Gunakan kredensial admin:
```
URL: http://localhost:3000/login
Username: admin
Password: 12345678
```

### 2. Akses Admin Panel

Setelah login berhasil, klik tombol **⚙️ Admin** di navbar (bagian atas kanan).

Atau langsung buka: `http://localhost:3000/admin`

---

## Menu Admin Panel

### 1. Dashboard (📊)
Halaman utama dengan statistik:
- Total produk
- Total pesanan
- Total pengguna
- Total pendapatan
- Pesanan pending
- 5 pesanan terbaru

### 2. Produk (📦)
Kelola seluruh katalog produk:
- Lihat semua produk
- Tambah produk baru
- Edit produk
- Hapus produk

**Fitur Form:**
- Nama produk
- Harga
- Kategori
- Brand
- Stok
- Diskon (%)
- Deskripsi
- URL Gambar

### 3. Pesanan (🛒)
Kelola semua pesanan dari customer:
- Lihat semua pesanan
- Detail pesanan (item, total, pembeli)
- Update status pesanan

**Status yang tersedia:**
- Pending ⏳
- Confirmed ✅
- Shipped 📦
- Delivered 🎁

### 4. Pengguna (👥)
Kelola akun pengguna:
- Lihat semua pengguna
- Detail pengguna (profil, info kontak)
- Hapus pengguna

---

## Fitur Utama

### ✨ Dashboard Statistics
- Real-time stats dari database
- Desain card dengan icon emoji
- Warna gradient untuk visual menarik
- 5 pesanan terbaru ditampilkan

### 📋 Data Tables
- Responsive tables
- Hover effects
- Status badges dengan color coding
- Action buttons (Edit, Delete, Detail)

### 🎨 Modern UI
- Sidebar navigation dengan gradient
- Color scheme: Purple & Violet
- Icons menggunakan emoji
- Smooth transitions
- Mobile responsive

### 🔒 Security
- Protected routes (admin only)
- Token-based authentication
- Role checking di backend
- Admin can't delete other admins

---

## Tips & Trik

### 📱 Desktop vs Mobile
- Di desktop: Full sidebar + content area
- Di mobile: Horizontal nav + stacked layout

### 💾 Auto-Refresh
- Klik "Detail" untuk refresh data terbaru
- Form auto-clear setelah submit

### 🎯 Workflow
1. Pantau dashboard untuk overview
2. Update status pesanan customer
3. Kelola stok produk
4. Monitor user registrations
5. Gunakan diskon untuk promosi

### ⚡ Shortcuts
- Klik nama pesanan untuk detail
- Username biru = clickable untuk detail
- Status badges warna-warni = easy identification
- Stok merah = low stock warning

---

## Common Tasks

### Menambah Produk Baru
1. Klik menu "Produk"
2. Klik "+ Tambah Produk"
3. Isi form dengan data produk
4. Klik "Simpan"
5. Produk muncul di tabel

### Update Status Pesanan
1. Klik menu "Pesanan"
2. Lihat pesanan di tabel
3. Klik "Detail" pada pesanan yang ingin diupdate
4. Panel detail muncul di kanan
5. Klik tombol status baru (Confirmed, Shipped, atau Delivered)
6. Status terupdate otomatis

### Menghapus Customer
1. Klik menu "Pengguna"
2. Lihat daftar user di tabel
3. Klik "Detail" pada user yang ingin dihapus
4. Klik tombol "Hapus User" (jika ada)
5. Konfirmasi penghapusan
6. User terhapus dari database

---

## Troubleshooting

### Tombol Admin Tidak Muncul di Navbar
- Pastikan login dengan akun admin (role harus 'admin')
- Cek browser console untuk error
- Coba refresh halaman

### Error "Admin access required"
- Akun user tidak memiliki role admin
- Token mungkin expired, login ulang
- Cek di database table users, role harus 'admin'

### Data Tidak Ter-Update
- Klik tombol Detail untuk refresh
- Refresh halaman (F5)
- Cek koneksi internet
- Cek Backend running di port 5252

### Form Tidak Bisa Submit
- Pastikan field required sudah diisi
- Cek browser console untuk error detail
- Cek Backend API endpoints
- Pastikan token valid

---

## API Reference (Untuk Developer)

Semua API memerlukan header:
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Products
```
POST   /api/admin/products        # Tambah
PUT    /api/admin/products/:id    # Edit
DELETE /api/admin/products/:id    # Hapus
```

### Orders
```
GET    /api/admin/orders           # Ambil semua
PUT    /api/admin/orders/:id/status # Update status
```

### Users
```
GET    /api/admin/users    # Ambil semua
DELETE /api/admin/users/:id # Hapus user
```

---

## File Locations

### Frontend
```
✅ frontend/src/pages/AdminPanel.jsx
✅ frontend/src/components/Admin/AdminDashboard.jsx
✅ frontend/src/components/Admin/ProductManagement.jsx
✅ frontend/src/components/Admin/OrderManagement.jsx
✅ frontend/src/components/Admin/UserManagement.jsx
✅ frontend/src/components/AdminRoute.jsx
✅ frontend/src/styles/AdminPanel.css
```

### Backend
```
✅ backend/server.js (dengan admin endpoints)
```

### Documentation
```
📖 /ADMIN_PANEL.md (lengkap)
📖 /ADMIN_QUICK_START.md (ini)
```

---

## Color Reference

- **Primary:** #667eea (Purple)
- **Secondary:** #764ba2 (Violet)
- **Success:** #10b981 (Green)
- **Warning:** #f59e0b (Orange)
- **Danger:** #f5576c (Red)
- **Info:** #2563eb (Blue)

---

## Next Steps

1. ✅ Login dengan admin
2. ✅ Explore Dashboard
3. ✅ Tambah/Edit produk
4. ✅ Update status pesanan
5. ✅ Kelola users
6. ✅ Monitor statistics

---

**Status:** ✅ Ready to Use  
**Version:** 1.0.0  
**Last Updated:** 2026-04-02
