@echo off
REM TOKO ELEKTRONIK - Start All Services
echo.
echo ========================================
echo  TOKO ELEKTRONIK - Memulai Semua Service
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js tidak terinstall!
    echo Silakan install Node.js dari https://nodejs.org/
    pause
    exit /b 1
)

echo [1/4] Mengecek struktur folder...
if not exist "backend" (
    echo ERROR: Folder backend tidak ditemukan!
    pause
    exit /b 1
)

if not exist "frontend" (
    echo ERROR: Folder frontend tidak ditemukan!
    pause
    exit /b 1
)

echo [2/4] Membuka Backend (Terminal 1)...
start cmd /k "cd backend && npm install && npm start"
timeout /t 3 /nobreak

echo [3/4] Membuka Frontend (Terminal 2)...
start cmd /k "cd frontend && npm install && npm start"
timeout /t 2 /nobreak

echo.
echo ========================================
echo  ✅ Semua service telah dimulai!
echo ========================================
echo.
echo Akses aplikasi di:
echo   Frontend: http://localhost:3000
echo   Backend API: http://localhost:5252
echo.
echo Demo Login:
echo   Username: admin
echo   Password: 12345678
echo.
echo Tekan CTRL+C di setiap terminal untuk menghentikan service.
echo.
pause
