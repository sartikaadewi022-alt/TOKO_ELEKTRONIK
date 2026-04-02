#!/bin/bash

echo "========================================"
echo "  TOKO ELEKTRONIK - Memulai Semua Service"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js tidak terinstall!"
    echo "Silakan install Node.js dari https://nodejs.org/"
    exit 1
fi

echo "[1/4] Mengecek struktur folder..."
if [ ! -d "backend" ]; then
    echo "ERROR: Folder backend tidak ditemukan!"
    exit 1
fi

if [ ! -d "frontend" ]; then
    echo "ERROR: Folder frontend tidak ditemukan!"
    exit 1
fi

echo "[2/4] Membuka Backend..."
cd backend
npm install > /dev/null 2>&1
npm start &
BACKEND_PID=$!
cd ..

sleep 3

echo "[3/4] Membuka Frontend..."
cd frontend
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!
cd ..

sleep 2

echo ""
echo "========================================"
echo "  ✅ Semua service telah dimulai!"
echo "========================================"
echo ""
echo "Akses aplikasi di:"
echo "  Frontend: http://localhost:3000"
echo "  Backend API: http://localhost:5252"
echo ""
echo "Demo Login:"
echo "  Username: admin"
echo "  Password: 12345678"
echo ""
echo "Untuk menghentikan: Press Ctrl+C"
echo ""

# Wait for CTRL+C
wait
