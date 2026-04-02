# TOKO ELEKTRONIK - Backend API

Backend API Toko Elektronik dibangun dengan Node.js, Express.js, dan Supabase.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Pastikan kredensial Supabase di .env sudah benar

# Jalankan server
npm start

# Untuk development
npm run dev
```

Server akan berjalan di `http://localhost:5252`

## 🗂️ Struktur File

```
backend/
├── server.js           # Main Express server
├── supabase.js        # Supabase client configuration
├── package.json       # Dependencies
├── .env              # Environment variables
├── .gitignore
└── database.sql      # Database schema
```

## 📝 Environment Variables (.env)

```
SUPABASE_URL=https://aqeylrurxbimfvqpsnqj.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5252
NODE_ENV=development
```

## 🔌 API Endpoints

### Auth
- `POST /api/register` - Register new user
- `POST /api/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product detail
- `GET /api/products-categories` - Get all categories

### Orders (Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order detail
- `PUT /api/orders/:id` - Update order status

### User (Protected)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## 🛠️ Dependencies

- express: Web framework
- cors: Cross-origin resource sharing
- @supabase/supabase-js: Supabase client
- jwt-decode: JWT decoder
- bcryptjs: Password hashing
- dotenv: Environment variables

## 📊 Database Schema

Lihat `database.sql` untuk skema lengkap. Tabel utama:
- users
- products
- orders

## 🔒 Security

- Password di-hash dengan bcryptjs
- JWT untuk authentication
- CORS headers configured
- Environment variables untuk kredensial sensitif

## ⚠️ Development Notes

- Jalankan di port 5252
- JWT token berlaku 24 jam
- Pastikan Supabase project sudah setup
