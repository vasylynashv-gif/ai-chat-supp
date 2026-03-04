# Deployment Guide

## Quick Start with Docker

1. **Clone and setup**
   ```bash
   git clone <repository-url>
   cd clinic-management
   chmod +x start.sh
   ./start.sh
   ```

2. **Update OpenAI API Key**
   - Edit `.env` file in the root directory
   - Set `OPENAI_API_KEY=your-actual-openai-api-key`

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:4000
   - API Docs: http://localhost:4000/api
   - Admin: admin@clinic.com / admin123

## Manual Development Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally or connection string
- OpenAI API key

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and OpenAI API key
npm run seed
npm run start:dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Production Deployment

### Backend (Railway/Render)
1. Connect repository
2. Set environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `OPENAI_API_KEY`
   - `PORT=4000`
   - `NODE_ENV=production`
3. Deploy

### Frontend (Vercel)
1. Connect repository
2. Set build settings:
   - Build command: `cd frontend && npm run build`
   - Output directory: `frontend/.next`
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL=https://your-backend-url.com`
4. Deploy

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/clinic-management
JWT_SECRET=your-super-secret-jwt-key-change-in-production
OPENAI_API_KEY=sk-your-openai-api-key
PORT=4000
NODE_ENV=development
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Database Setup

The application uses MongoDB. On first run, execute the seed script:
```bash
npm run seed
```

This creates:
- Default clinic information
- Admin user (admin@clinic.com / admin123)

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:4000/api
- JSON spec: http://localhost:4000/api-json

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env

2. **OpenAI API Error**
   - Verify API key is correct
   - Check OpenAI account has credits

3. **CORS Issues**
   - Ensure frontend URL is in backend CORS config
   - Check environment variables

4. **Build Errors**
   - Run `npm install` in both directories
   - Check Node.js version (18+ required)

### Docker Issues

1. **Port Conflicts**
   ```bash
   docker-compose down
   # Change ports in docker-compose.yml if needed
   docker-compose up -d
   ```

2. **Database Persistence**
   ```bash
   # To reset database
   docker-compose down -v
   docker-compose up -d
   ```

## Monitoring

### Health Checks
- Backend: GET http://localhost:4000/
- Frontend: http://localhost:3000/

### Logs
```bash
# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Development logs
cd backend && npm run start:dev
cd frontend && npm run dev
```