@echo off
REM Development startup script for Risk Calculator (Windows)
echo 🚀 Starting Risk Calculator in Development Mode

REM Check if .env file exists
if not exist .env (
    echo ⚠️  .env file not found. Creating from .env.example...
    if exist .env.example (
        copy .env.example .env
        echo ✅ .env file created. Please review and update the configuration.
    ) else (
        echo ❌ .env.example file not found. Please create a .env file manually.
        pause
        exit /b 1
    )
)

REM Stop existing containers
echo 🛑 Stopping existing containers...
docker-compose down --remove-orphans

REM Build and start services
echo 🔨 Building and starting services...
docker-compose up --build -d

REM Wait for services to be ready
echo ⏳ Waiting for services to be ready...
timeout /t 15 /nobreak

REM Check service health
echo 🔍 Checking service health...
docker-compose ps

REM Run database migrations
echo 🗄️  Running database migrations...
docker-compose exec backend npx prisma migrate deploy

echo ✅ Risk Calculator is ready!
echo 🌐 Frontend: http://localhost:3001
echo 🔧 Backend API: http://localhost:3000
echo 📚 API Documentation: http://localhost:3000/api/docs
echo 🗄️  Database: localhost:5432
echo.
echo 📋 Useful commands:
echo   View logs: docker-compose logs -f
echo   Stop services: docker-compose down
echo   Restart services: docker-compose restart
pause