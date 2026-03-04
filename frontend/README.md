# 🎨 Frontend Web Application

## Description

This is the frontend web application for the AI-powered clinic management system, built with [Next.js 15](https://nextjs.org) and React 19. It provides a modern, responsive interface for both public users and administrators.

## 🛠️ Installation

```bash
npm install
```

## 🏃‍♂️ Running the Application

```bash
# development mode (recommended)
npm run dev

# build for production
npm run build

# start production server
npm run start

# lint the code
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## ⚙️ Environment Configuration

Create a `.env.local` file in the frontend directory with the following variables:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:4000

# Application Configuration
NEXT_PUBLIC_APP_NAME="Clinic Management System"
NEXT_PUBLIC_APP_VERSION="1.0.0"
```

## 🗂️ Project Structure

```
src/
├── app/                # Next.js App Router pages
│   ├── admin/         # Admin dashboard pages
│   ├── chat/         # Chat interface pages
│   ├── login/        # Authentication pages
│   └── layout.tsx    # Root layout component
├── components/         # Reusable React components
│   ├── ui/           # Shadcn UI components
│   ├── chat-fab.tsx  # Floating chat button
│   └── theme-provider.tsx
└── lib/               # Utility functions and API client
    ├── api.ts        # API client configuration
    ├── auth.ts       # Authentication utilities
    └── utils.ts      # Helper functions
```

## 🎨 Key Features

- **🌍 Public Website** - Clinic information and services
- **💬 AI Chat Interface** - Interactive chat with floating action button
- **👨‍💼 Admin Dashboard** - Statistics, charts, and data management
- **🎨 Theme Support** - Dark/light mode toggle with system preference
- **📱 Responsive Design** - Mobile-first design approach
- **🔐 Authentication** - JWT-based user authentication
- **📊 Data Visualization** - Charts and statistics with Recharts
- **⚡ Performance** - Optimized with Next.js 15 App Router

## 🎯 Pages & Routes

### Public Routes
- `/` - Home page with clinic information and AI chat
- `/chat` - Full-screen chat interface (mobile-optimized)

### Protected Routes
- `/admin` - Admin dashboard with statistics and management
- `/login` - Authentication page for administrators

## 🎨 UI Components

This project uses [Shadcn UI](https://ui.shadcn.com/) components with:
- **Tailwind CSS** for styling
- **Radix UI** primitives for accessibility
- **Class Variance Authority** for component variants
- **Lucide React** for icons

## 🚀 Deployment

### Vercel (Recommended)
The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

```bash
# Deploy to Vercel
npm install -g vercel
vercel --prod
```

### Manual Deployment
For other platforms:

```bash
npm run build
npm run start
```

## 📄 License

This project is licensed under the MIT License.
