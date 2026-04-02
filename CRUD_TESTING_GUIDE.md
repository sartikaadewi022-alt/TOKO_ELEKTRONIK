# 🔧 CRUD Testing Guide

## Overview

Semua CRUD operations (Create, Read, Update, Delete) untuk admin panel sudah diperbaiki dengan:
- ✅ Proper data validation dan type conversion
- ✅ Better error handling dan logging
- ✅ Consistent response format
- ✅ Enhanced admin verification

---

## Testing CRUD Operations

### 1. Login Sebagai Admin

```bash
# Test via browser
URL: http://localhost:3000/login
Username: admin
Password: 12345678
```

Atau via API:
```bash
curl -X POST http://localhost:5252/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"12345678"}'
```

Response akan include token dan user dengan role 'admin':
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@tokoelektronik.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 2. Check Admin Status (Debug Endpoint)

```bash
curl -X GET http://localhost:5252/api/test/check-admin \
  -H "Authorization: Bearer <token>"
```

Response:
```json
{
  "user": {
    "id": 1,
    "username": "admin",
    "role": "admin"
  },
  "isAdmin": true,
  "message": "User is admin"
}
```

---

### 3. CREATE Product

**Via Admin Panel:**
1. Login → Click "⚙️ Admin"
2. Click "📦 Produk"
3. Click "+ Tambah Produk"
4. Fill form dengan data produk
5. Click "Simpan"

**Via API:**
```bash
curl -X POST http://localhost:5252/api/admin/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Test Product",
    "price": 100000,
    "category": "Test",
    "brand": "Test Brand",
    "description": "Test description",
    "stock": 10,
    "discount": 5,
    "image_url": "https://via.placeholder.com/300"
  }'
```

**Expected Response (201):**
```json
{
  "message": "Product created successfully",
  "product": {
    "id": 13,
    "name": "Test Product",
    "price": 100000,
    "category": "Test",
    "brand": "Test Brand",
    "stock": 10,
    "discount": 5,
    "created_at": "2026-04-02T10:30:00Z"
  }
}
```

---

### 4. READ (Get All) Products

**Via Admin Panel:**
- Click "📦 Produk" → lihat tabel semua produk

**Via API:**
```bash
curl -X GET "http://localhost:5252/api/products"
```

**Expected Response (200):**
```json
{
  "products": [
    {
      "id": 1,
      "name": "Smartphone Samsung Galaxy A73",
      "price": 4500000,
      "category": "Smartphone",
      "brand": "Samsung",
      "stock": 50,
      "discount": 10
    },
    ...
  ]
}
```

---

### 5. UPDATE Product

**Via Admin Panel:**
1. Click "📦 Produk"
2. Find produk di tabel
3. Click "Edit"
4. Update data
5. Click "Simpan"

**Via API:**
```bash
curl -X PUT http://localhost:5252/api/admin/products/13 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Updated Product",
    "price": 150000,
    "stock": 20,
    "discount": 10
  }'
```

**Expected Response (200):**
```json
{
  "message": "Product updated successfully",
  "product": {
    "id": 13,
    "name": "Updated Product",
    "price": 150000,
    "stock": 20,
    "discount": 10,
    "updated_at": "2026-04-02T10:35:00Z"
  }
}
```

---

### 6. DELETE Product

**Via Admin Panel:**
1. Click "📦 Produk"
2. Find produk di tabel
3. Click "Hapus"
4. Confirm deletion

**Via API:**
```bash
curl -X DELETE http://localhost:5252/api/admin/products/13 \
  -H "Authorization: Bearer <token>"
```

**Expected Response (200):**
```json
{
  "message": "Product deleted successfully"
}
```

---

### 7. UPDATE Order Status

**Via Admin Panel:**
1. Click "🛒 Pesanan"
2. Click "Detail" pada pesanan
3. Click tombol status baru (Confirmed, Shipped, Delivered)

**Via API:**
```bash
curl -X PUT http://localhost:5252/api/admin/orders/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"status":"shipped"}'
```

**Status Options:**
- `pending` - Pesanan baru
- `confirmed` - Dikonfirmasi
- `shipped` - Dalam pengiriman
- `delivered` - Tiba

---

### 8. DELETE User

**Via Admin Panel:**
1. Click "👥 Pengguna"
2. Click "Detail" pada user
3. Click "Hapus User" (hanya untuk non-admin)

**Via API:**
```bash
curl -X DELETE http://localhost:5252/api/admin/users/5 \
  -H "Authorization: Bearer <token>"
```

---

## Error Handling

### Common Errors & Solutions

**1. "Admin access required"**
- Cause: User tidak admin atau token invalid
- Solution: Login dengan akun admin, jangan edit backend token

**2. "No token provided"**
- Cause: Authorization header tidak dikirim
- Solution: Pastikan header include `Authorization: Bearer <token>`

**3. "Product not found"**
- Cause: ID produk tidak ada
- Solution: Pastikan ID benar, lihat daftar produk dulu

**4. "Name, price, and category are required"**
- Cause: Required fields tidak diisi
- Solution: Isi semua field yang wajib di form

**5. Token expired**
- Cause: Token sudah lebih dari 24 jam
- Solution: Login ulang untuk dapatkan token baru

---

## Response Format Consistency

Semua CRUD responses mengikuti format:

```json
{
  "message": "Operation successful",
  "product/order/user": { /* data */ }
}
```

atau untuk error:

```json
{
  "error": "Error message here"
}
```

---

## Debug Endpoints

**Check Admin Status:**
```bash
curl -X GET http://localhost:5252/api/test/check-admin \
  -H "Authorization: Bearer <token>"
```

**Test Login:**
```bash
curl -X POST http://localhost:5252/api/test/login-debug \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"12345678"}'
```

**Health Check:**
```bash
curl http://localhost:5252/api/health
```

---

## Data Validation

### Product Create/Update

| Field | Type | Required | Format |
|-------|------|----------|--------|
| name | string | ✅ | Min 1 char |
| price | number | ✅ | > 0 |
| category | string | ✅ | Min 1 char |
| brand | string | ✅ | Min 1 char |
| description | string | ❌ | Any |
| stock | number | ❌ | >= 0 |
| discount | number | ❌ | 0-100 |
| image_url | string | ❌ | Valid URL |

### Order Update

| Field | Type | Required | Options |
|-------|------|----------|---------|
| status | string | ✅ | pending, confirmed, shipped, delivered |

---

## Testing Workflow

### Scenario 1: Complete Product Lifecycle

```
1. ✅ Login as admin
2. ✅ Create new product (CREATE)
3. ✅ View all products (READ)
4. ✅ Edit the product (UPDATE)
5. ✅ Delete the product (DELETE)
6. ✅ Verify product deleted from list
```

### Scenario 2: Order Management

```
1. ✅ View all orders
2. ✅ Click detail on an order
3. ✅ Update status from pending → confirmed
4. ✅ Update status from confirmed → shipped
5. ✅ Update status from shipped → delivered
6. ✅ Verify status changes reflected
```

### Scenario 3: User Management

```
1. ✅ View all users
2. ✅ Click detail on a user
3. ✅ Delete non-admin user
4. ✅ Verify user removed from list
5. ✅ Try to delete admin (should fail)
```

---

## Performance Tips

- Data loading should be < 1 second
- Form submission should give feedback < 500ms
- Database queries are optimized with indexes
- API responses are consistent and fast

---

## Troubleshooting

### Frontend doesn't update after CRUD operation

**Solution:** Component should auto-fetch data after operation. Check:
- Console for errors
- Network tab in DevTools
- Backend logs

### Admin button doesn't appear in navbar

**Solution:** User role must be 'admin':
```bash
# Check in database
SELECT username, role FROM users WHERE username = 'admin';
# Should return: admin | admin
```

### CRUD buttons disabled or not working

**Solution:** Check token validity:
```bash
curl -X GET http://localhost:5252/api/test/check-admin \
  -H "Authorization: Bearer <your-token>"
```

---

## Next Steps

✅ All CRUD operations are now fully functional
✅ Response handling is consistent
✅ Error handling is comprehensive
✅ Debug endpoints are available for troubleshooting

**Ready to test!** Start with the Complete Product Lifecycle scenario above.

---

**Status:** ✅ All CRUD Fixed  
**Version:** 1.1.0 (Enhanced)  
**Last Updated:** 2026-04-02
