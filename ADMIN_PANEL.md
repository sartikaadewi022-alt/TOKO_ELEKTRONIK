# 🛠️ Admin Panel Documentation

## Akses Admin Panel

Admin panel dapat diakses melalui route `/admin` (contoh: `http://localhost:3000/admin`).

**Persyaratan:**
- Harus login dengan akun yang memiliki role `admin`
- Token JWT harus valid

Tombol "⚙️ Admin" akan muncul di navbar untuk user dengan role admin.

---

## Fitur Admin Panel

### 1. 📊 Dashboard

Menampilkan overview statistik toko:

- **Total Produk** - Jumlah semua produk yang ada
- **Total Pesanan** - Jumlah pesanan yang pernah dibuat
- **Total Pengguna** - Jumlah akun pengguna terdaftar
- **Total Pendapatan** - Revenue keseluruhan dari semua pesanan
- **Pesanan Pending** - Jumlah pesanan yang masih status pending

**Fitur Tambahan:**
- Grafik statistik menampilkan data real-time
- Daftar 5 pesanan terbaru dengan status saat ini

---

### 2. 📦 Manajemen Produk

Menu untuk mengelola semua produk elektronik di toko.

#### Fitur:
- **Lihat Semua Produk** - Tabel dengan kolom: Nama, Kategori, Harga, Stok, Diskon
- **Tambah Produk Baru** - Form untuk input produk baru
- **Edit Produk** - Mengubah informasi produk yang sudah ada
- **Hapus Produk** - Menghapus produk dari database

#### Form Input:
```
- Nama Produk (required)
- Harga (required, angka)
- Stok (angka, default 0)
- Diskon (0-100%, default 0)
- Kategori (required)
- Brand (required)
- Deskripsi (text area)
- URL Gambar (optional)
```

#### Status Stok:
- **🟢 In Stock** - Stok > 10 unit
- **🟡 Low Stock** - Stok ≤ 10 unit

---

### 3. 🛒 Manajemen Pesanan

Mengelola semua pesanan dari semua customer.

#### Fitur:
- **Lihat Semua Pesanan** - Tabel dengan kolom: No. Pesanan, User ID, Total, Status, Tanggal
- **Detail Pesanan** - Klik "Detail" untuk melihat informasi lengkap
- **Update Status** - Mengubah status pesanan

#### Status Pesanan:
```
1. Pending ⏳     - Pesanan baru, menunggu konfirmasi
2. Confirmed ✅   - Pesanan dikonfirmasi penjual
3. Shipped 📦    - Pesanan dalam pengiriman
4. Delivered 🎁   - Pesanan telah sampai
```

#### Detail Pesanan:
- No. Pesanan
- User ID (pembeli)
- Total amount
- Status saat ini
- Tanggal pesanan
- Daftar item yang dipesan
  - Nama produk
  - Jumlah
  - Harga satuan

---

### 4. 👥 Manajemen Pengguna

Mengelola semua pengguna (customer dan admin).

#### Fitur:
- **Lihat Semua Pengguna** - Tabel dengan kolom: Username, Email, No. Telepon, Role, Tanggal Daftar
- **Detail Pengguna** - Klik "Detail" untuk melihat informasi lengkap
- **Hapus Pengguna** - Menghapus akun customer (tidak bisa menghapus admin)

#### Detail Pengguna:
- Avatar (inisial username)
- Username
- Email
- No. Telepon
- Alamat
- Role (Admin/User)
- Tanggal Terdaftar
- Tombol Hapus User (jika user bukan admin)

---

## API Endpoints (Admin Only)

Semua endpoint admin memerlukan:
- Header: `Authorization: Bearer <token>`
- Response: JSON

### Product Management

#### Tambah Produk
```http
POST /api/admin/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "string (required)",
  "price": "number (required)",
  "description": "string",
  "image_url": "string",
  "category": "string (required)",
  "brand": "string",
  "stock": "number",
  "discount": "number (0-100)"
}
```

Response:
```json
{
  "message": "Product created successfully",
  "product": {
    "id": 1,
    "name": "Smartphone Samsung Galaxy A73",
    "price": 4500000,
    ...
  }
}
```

#### Edit Produk
```http
PUT /api/admin/products/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "string",
  "price": "number",
  "stock": "number",
  ...
}
```

#### Hapus Produk
```http
DELETE /api/admin/products/:id
Authorization: Bearer <token>
```

### Order Management

#### Ambil Semua Pesanan
```http
GET /api/admin/orders
Authorization: Bearer <token>
```

Response:
```json
{
  "orders": [
    {
      "id": 1,
      "order_number": "ORD-1234567890",
      "user_id": 2,
      "total": 10000000,
      "status": "pending",
      "items": [...],
      "created_at": "2026-04-02T10:30:00Z"
    }
  ]
}
```

#### Update Status Pesanan
```http
PUT /api/admin/orders/:id/status
Content-Type: application/json
Authorization: Bearer <token>

{
  "status": "confirmed|shipped|delivered"
}
```

### User Management

#### Ambil Semua Pengguna
```http
GET /api/admin/users
Authorization: Bearer <token>
```

Response:
```json
{
  "users": [
    {
      "id": 1,
      "username": "admin",
      "email": "admin@tokoelektronik.com",
      "phone": "081234567890",
      "address": "Jl. Elektronik No. 123",
      "role": "admin",
      "created_at": "2026-04-02T10:00:00Z"
    }
  ]
}
```

#### Hapus Pengguna
```http
DELETE /api/admin/users/:id
Authorization: Bearer <token>
```

---

## Demo Admin Credentials

```
Username: admin
Password: 12345678
Role: admin
```

---

## Permissions

| Feature | Admin | User |
|---------|-------|------|
| Dashboard | ✅ | ❌ |
| Lihat Produk | ✅ | ✅ |
| Tambah/Edit/Hapus Produk | ✅ | ❌ |
| Lihat Semua Pesanan | ✅ | ❌ |
| Update Status Pesanan | ✅ | ❌ |
| Lihat Pesanan Sendiri | ✅ | ✅ |
| Lihat Semua Pengguna | ✅ | ❌ |
| Hapus Pengguna | ✅ | ❌ |
| Edit Profil Sendiri | ✅ | ✅ |

---

## Design & UI

### Color Scheme
- **Primary Gradient:** Purple (#667eea) → Violet (#764ba2)
- **Accent Colors:**
  - Success: Green (#10b981)
  - Warning: Orange (#f59e0b)
  - Danger: Red (#f5576c)
  - Info: Blue (#2563eb)

### Components
- **Sidebar Navigation** - Fixed sidebar dengan gradient background
- **Cards** - Statistik dengan icon dan data
- **Tables** - Responsive tables dengan hover effects
- **Modals** - Detail panel untuk order dan user
- **Forms** - Input fields untuk product management
- **Badges** - Status badges dengan color coding

### Responsive Design
- Desktop: Full layout dengan sidebar + content
- Tablet: Sidebar berubah menjadi horizontal nav
- Mobile: Stack layout dengan navigation di atas

---

## Tips & Best Practices

1. **Manajemen Stok** - Update stok saat ada pembelian atau restok
2. **Update Pesanan** - Jangan lupa update status pesanan sesuai dengan kondisi real
3. **Monitoring** - Periksa dashboard secara berkala untuk melihat performa toko
4. **Harga Kompetitif** - Gunakan fitur diskon untuk promo atau clearance sale
5. **Backup Data** - Pastikan backup database secara berkala

---

## Troubleshooting

### Error: "Admin access required"
- User tidak memiliki role admin
- Token expired
- Login ulang dengan akun admin

### Error: "Product not found"
- ID produk tidak ada di database
- Produk mungkin sudah dihapus

### Error: "Cannot delete admin users"
- Tidak bisa menghapus user dengan role admin
- Hanya bisa menghapus user dengan role 'user'

---

## File Structure

```
frontend/
├── src/
│   ├── pages/
│   │   └── AdminPanel.jsx           # Main admin panel page
│   ├── components/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.jsx   # Dashboard statistics
│   │   │   ├── ProductManagement.jsx # Product CRUD
│   │   │   ├── OrderManagement.jsx   # Order management
│   │   │   └── UserManagement.jsx    # User management
│   │   ├── AdminRoute.jsx           # Admin protection route
│   │   └── Navbar.jsx               # Updated with admin link
│   └── styles/
│       └── AdminPanel.css           # All admin panel styles

backend/
├── server.js                        # API endpoints updated
│   ├── POST   /api/admin/products
│   ├── PUT    /api/admin/products/:id
│   ├── DELETE /api/admin/products/:id
│   ├── GET    /api/admin/orders
│   ├── PUT    /api/admin/orders/:id/status
│   ├── GET    /api/admin/users
│   └── DELETE /api/admin/users/:id
```

---

**Version:** 1.0.0  
**Last Updated:** 2026-04-02  
**Status:** ✅ Production Ready
