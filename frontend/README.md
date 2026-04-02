# TOKO ELEKTRONIK - Frontend

Frontend modern untuk TOKO ELEKTRONIK dibangun dengan React 18 dan Context API.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Jalankan development server
npm start

# Build untuk production
npm run build
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🗂️ Struktur File

```
frontend/
├── src/
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── ShoppingCart.jsx
│   │   ├── Checkout.jsx
│   │   ├── OrderHistory.jsx
│   │   └── Profile.jsx
│   ├── components/     # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/        # State management
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── App.jsx         # Main app component
│   └── index.js        # Entry point
├── public/
│   └── index.html
├── package.json
└── .gitignore
```

## 🎯 Pages

- **Login** - User authentication
- **Register** - User registration
- **Dashboard** - Product catalog with filters
- **ProductDetail** - Single product view
- **ShoppingCart** - Cart management
- **Checkout** - Order placement
- **OrderHistory** - Track orders
- **Profile** - User profile management

## 🔌 API Configuration

Backend URL: `http://localhost:5252`

Endpoints called:
- `/api/register` - Registration
- `/api/login` - Login
- `/api/products` - Get products
- `/api/orders` - Order management
- `/api/users/profile` - User profile

## 🎨 Design System

- **Primary Color:** #667eea (Purple)
- **Secondary Color:** #764ba2 (Violet)
- **Accent Color:** #f5576c (Red)
- **Background:** #f5f5f5 (Light Gray)

## 🛠️ State Management

### AuthContext
- User authentication state
- Login/Logout functions
- Token management

### CartContext
- Shopping cart items
- Cart operations (add, remove, update)
- Price calculations

## 📱 Responsive Design

- Mobile-first approach
- Breakpoint: 768px
- Touch-friendly interface
- Optimized for all screen sizes

## 🔄 Features

✅ Product filtering & searching
✅ Real-time cart management
✅ Order tracking
✅ User profile management
✅ Protected routes
✅ Responsive design
✅ Modern animations

## 🚀 Build for Production

```bash
npm run build
```

Output akan tersimpan di folder `build/`

## ⚠️ Development Notes

- Jalankan di port 3000
- Pastikan backend sudah berjalan
- localStorage digunakan untuk cart & token persistence
- Images menggunakan placeholder URLs
