#!/bin/bash

MODE=${1:-prod}

echo "🏥 Starting Clinic Management System in $MODE mode..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if root .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  Root .env file not found. Creating from template..."
    cp .env.example .env
    echo "📝 Please update .env with your OpenAI API key and other settings"
fi

if [ "$MODE" = "dev" ]; then
    echo "🐳 Starting development databases only..."
    docker-compose -f docker-compose.dev.yml up -d
    echo "✅ Development databases are ready!"
    echo "📊 MongoDB: mongodb://localhost:27017/clinic-management"
    echo "🔴 Redis: redis://localhost:6379"
    echo ""
    echo "Now run the applications locally:"
    echo "Backend: cd backend && npm run start:dev"
    echo "Frontend: cd frontend && npm run dev"
else
    echo "🐳 Starting full production stack..."
    docker-compose up -d --build
    
    echo "⏳ Waiting for services to start..."
    sleep 30
    
    echo "🌱 Seeding database..."
    docker exec clinic-backend npm run seed
    
    echo "✅ Clinic Management System is ready!"
    echo ""
    echo "🌐 Frontend: http://localhost:3000"
    echo "🔧 Backend API: http://localhost:4000"
    echo "📚 API Docs: http://localhost:4000/api"
    echo "📊 MongoDB: mongodb://admin:password123@localhost:27017/clinic-management"
    echo "🔴 Redis: redis://localhost:6379"
fi

echo ""
echo "👤 Admin Login:"
echo "   Email: admin@clinic.com"
echo "   Password: admin123"
echo ""
echo "To stop the system, run: docker-compose down"