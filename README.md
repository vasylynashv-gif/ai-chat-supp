<div align="center">

# 🏥 AI-Powered Clinic Management System

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" />
  <img src="https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

### ✨ A complete full-stack AI-powered clinic support assistant featuring intelligent conversational AI for seamless appointment booking and comprehensive clinic management

<br/>

</div>

## 🤖 AI Agent Architecture

### OpenAI Integration Overview
Our clinic management system features a sophisticated AI agent powered by OpenAI's GPT-3.5-turbo model that serves as an intelligent virtual assistant for patients. The AI agent is designed to handle complex conversational flows, appointment booking, and provide comprehensive clinic information.

### AI Agent Capabilities

#### 🧠 Core Intelligence Features
- **Natural Language Processing**: Understands patient queries in natural language
- **Context-Aware Conversations**: Maintains conversation context throughout booking flows
- **Intent Recognition**: Automatically detects booking intentions and user needs
- **Multi-Step Workflow Management**: Handles complex appointment booking processes
- **Session Management**: Maintains user state across conversation sessions
- **Intelligent Fallbacks**: Graceful error handling and alternative suggestions

#### 📋 Appointment Booking Agent
The AI agent implements a sophisticated multi-step booking workflow:

1. **Intent Detection**: Recognizes booking keywords and user intentions
2. **Customer Identification**: Phone number verification and customer lookup
3. **New Customer Registration**: Automatic customer creation for new users
4. **Treatment Selection**: Interactive treatment options with button interfaces
5. **Date Selection**: Dynamic availability checking with calendar integration
6. **Time Slot Management**: Real-time slot availability and booking confirmation
7. **Booking Confirmation**: Complete appointment creation with details summary

#### 🔄 Conversation Flow Management
```
User Input → Intent Analysis → Context Evaluation → Response Generation → Action Execution
```

### Technical Implementation

#### Backend AI Service (`ai-chat.service.ts`)
```typescript
@Injectable()
export class AiChatService {
  private openai: OpenAI;
  
  constructor() {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }
}
```

**Key Features:**
- **OpenAI Client Integration**: Direct integration with OpenAI API
- **Dynamic System Prompts**: Context-aware prompt generation based on clinic data
- **Session State Management**: Persistent conversation state handling
- **Database Integration**: Real-time data access for appointments and customers
- **Error Handling**: Robust error management with fallback responses

#### AI Agent Workflow States
1. **Information Mode**: General clinic inquiries and information
2. **Booking Flow**: Multi-step appointment booking process
3. **Customer Verification**: Phone number and identity verification
4. **Treatment Selection**: Service and doctor selection
5. **Scheduling**: Date and time slot selection
6. **Confirmation**: Booking completion and confirmation

#### Frontend AI Interface (`chat-fab.tsx`)
- **Floating Action Button**: Accessible chat interface
- **Responsive Design**: Mobile and desktop optimized
- **Interactive Elements**: Button-based quick responses
- **Session Persistence**: Local storage for conversation continuity
- **Real-time Updates**: Live conversation updates

## 🏗️ Project Structure

```
clinic-management/
├── backend/                    # NestJS API Server
│   ├── src/
│   │   ├── controllers/       # API Controllers
│   │   │   ├── ai-chat.controller.ts    # AI Chat Endpoint
│   │   │   ├── appointments.controller.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── customers.controller.ts
│   │   │   └── stats.controller.ts
│   │   ├── services/          # Business Logic
│   │   │   ├── ai-chat.service.ts       # OpenAI Integration
│   │   │   ├── appointments.service.ts
│   │   │   ├── auth.service.ts
│   │   │   └── customers.service.ts
│   │   ├── schemas/           # MongoDB Schemas
│   │   │   ├── appointment.schema.ts
│   │   │   ├── clinic-info.schema.ts
│   │   │   ├── customer.schema.ts
│   │   │   └── user.schema.ts
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── guards/           # Authentication Guards
│   │   ├── strategies/       # Passport Strategies
│   │   └── modules/          # NestJS Modules
│   └── Dockerfile
├── frontend/                  # Next.js Web Application
│   ├── src/
│   │   ├── app/              # App Router Pages
│   │   ├── components/       # React Components
│   │   │   ├── ui/           # Shadcn UI Components
│   │   │   ├── chat-fab.tsx  # AI Chat Interface
│   │   │   └── theme-provider.tsx
│   │   └── lib/              # Utilities and API
│   └── Dockerfile
└── docker-compose.yml
```

## ✨ Key Features

<div align="center">

| 🏗️ **Backend (NestJS)** | 🎨 **Frontend (Next.js)** |
|---|---|
| 🤖 **AI Chat Integration** - OpenAI GPT-3.5-turbo powered assistant | 🌍 **Public Website** - Clinic information and AI chat interface |
| 🔐 **Authentication** - JWT-based auth with admin/user roles | 👨‍💼 **Admin Dashboard** - Statistics, charts, and data management |
| 📊 **Database** - MongoDB with Mongoose ODM | 🎨 **Theme Support** - Dark/light mode toggle |
| 📚 **API Documentation** - Swagger/OpenAPI integration | 📱 **Responsive Design** - Mobile and desktop optimized |
| 📋 **Data Models** - Customer, Appointment, ClinicInfo, User schemas | 💬 **Real-time Chat** - AI assistant with interactive elements |
| 📈 **Statistics** - Dashboard analytics and reporting | 🔑 **Authentication** - JWT token management |
| 🌐 **CORS** - Configured for frontend integration | 📊 **Charts** - Recharts for data visualization |

</div>

## 🛠️ Technology Stack

<div align="center">

<table>
<tr>
<td align="center">

**🚀 Backend Technologies**

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black)

</td>
<td align="center">

**🎨 Frontend Technologies**

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)
![ShadcnUI](https://img.shields.io/badge/ShadcnUI-000000?style=flat-square&logo=shadcnui&logoColor=white)

</td>
<td align="center">

**🤖 AI & Intelligence**

![OpenAI](https://img.shields.io/badge/OpenAI_GPT--3.5-412991?style=flat-square&logo=openai&logoColor=white)
![NLP](https://img.shields.io/badge/Natural_Language_Processing-FF6B6B?style=flat-square)
![Context Management](https://img.shields.io/badge/Context_Management-4ECDC4?style=flat-square)
![Intent Recognition](https://img.shields.io/badge/Intent_Recognition-45B7D1?style=flat-square)

</td>
</tr>
</table>

</div>

## 📋 Prerequisites

- Node.js 18+
- MongoDB (local or cloud)
- **OpenAI API Key** (Required for AI features)
- Docker (optional)

## 🚀 Quick Start Guide

<div align="center">

### 🐳 Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clinic-management
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your OpenAI API key and MongoDB URI
   ```

3. **Start all services**
   ```bash
   ./start.sh
   ```

4. **🌐 Access the applications**
   
   🎯 **Frontend**: [http://localhost:3000](http://localhost:3000)  
   🔧 **Backend API**: [http://localhost:4000](http://localhost:4000)  
   📚 **API Documentation**: [http://localhost:4000/api](http://localhost:4000/api)

</div>

---

### ⚙️ Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```

5. **Start the backend**
   ```bash
   npm run start:dev
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your backend URL
   ```

4. **Start the frontend**
   ```bash
   npm run dev
   ```

## 🔑 Default Admin Credentials

<div align="center">

| Field | Value |
|-------|-------|
| 📧 **Email** | `admin@clinic.com` |
| 🔒 **Password** | `admin123` |

> ⚠️ **Security Note**: Change these credentials in production!

</div>

## 🔧 Environment Configuration

### Backend (.env)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/clinic-management

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# OpenAI Configuration (Required)
OPENAI_API_KEY=your-openai-api-key-here

# Server
PORT=4000
NODE_ENV=development
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## 🤖 AI Agent Configuration

### OpenAI Model Settings
- **Model**: GPT-3.5-turbo
- **Max Tokens**: 500
- **Temperature**: 0.7 (balanced creativity and consistency)
- **System Prompt**: Dynamic based on clinic information

### Conversation Flow States
```typescript
interface SessionData {
  bookingFlow?: boolean;
  step?: 'phone' | 'name' | 'treatment' | 'date' | 'time' | 'booking_for';
  phone?: string;
  customerId?: string;
  customerName?: string;
  treatment?: string;
  date?: string;
  lastBookedCustomer?: CustomerInfo;
}
```

### AI Agent Prompt Engineering
The AI agent uses sophisticated prompt engineering to:
- Maintain professional medical communication
- Provide accurate clinic information
- Guide users through booking processes
- Handle edge cases and cancellations
- Offer contextual help and suggestions

## 📚 API Endpoints

### AI Chat
- `POST /ai-chat` - Chat with AI assistant
  ```json
  {
    "message": "I want to book an appointment",
    "sessionData": { "bookingFlow": true }
  }
  ```

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Customers
- `GET /customers` - Get all customers (protected)
- `POST /customers` - Create customer
- `GET /customers/:id` - Get customer by ID (protected)
- `PATCH /customers/:id` - Update customer (protected)
- `DELETE /customers/:id` - Delete customer (protected)

### Appointments
- `GET /appointments` - Get all appointments (protected)
- `POST /appointments` - Create appointment
- `GET /appointments/:id` - Get appointment by ID (protected)
- `PATCH /appointments/:id` - Update appointment (protected)
- `DELETE /appointments/:id` - Delete appointment (protected)

### Statistics
- `GET /stats/overview` - Dashboard overview stats (protected)
- `GET /stats/graph` - Chart data (protected)

## 🎨 Frontend Pages

### Public Pages
- `/` - Home page with clinic info and AI chat
- `/chat` - Full-screen chat interface (mobile)

### Admin Pages
- `/admin` - Admin dashboard with login and statistics
- `/login` - Admin login page

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
npm run test:e2e
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 🚀 Deployment

### Backend Deployment
1. Set environment variables including `OPENAI_API_KEY`
2. Configure MongoDB connection
3. Deploy to your preferred platform (Railway, Render, etc.)

### Frontend Deployment
1. Set `NEXT_PUBLIC_API_URL` to your backend URL
2. Deploy to Vercel or similar platform

## 🔒 Security Features

- JWT authentication with secure token handling
- Password hashing with bcrypt
- CORS configuration for cross-origin requests
- Input validation and sanitization
- Protected admin routes
- Environment variable security
- OpenAI API key protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation at `/api`
- Review the AI agent conversation flows
- Test the chat interface functionality

## 🔄 Future Enhancements

- [ ] **Advanced AI Features**
  - [ ] Multi-language support
  - [ ] Voice chat integration
  - [ ] Sentiment analysis
  - [ ] Personalized recommendations
- [ ] **Enhanced Booking**
  - [ ] Calendar integration
  - [ ] Email/SMS notifications
  - [ ] Recurring appointments
  - [ ] Waitlist management
- [ ] **Analytics & Reporting**
  - [ ] AI conversation analytics
  - [ ] Patient satisfaction tracking
  - [ ] Booking conversion metrics
  - [ ] Performance dashboards
- [ ] **Integration Features**
  - [ ] Electronic Health Records (EHR)
  - [ ] Payment processing
  - [ ] Telemedicine support
  - [ ] Mobile app development

## 🏆 Key Achievements

<div align="center">

<table>
<tr>
<td>

### 🤖 **AI & Intelligence**
- ✅ Fully functional OpenAI-powered assistant
- ✅ Natural language processing
- ✅ Context-aware conversations
- ✅ Intent recognition system

</td>
<td>

### 💼 **Business Features**
- ✅ End-to-end appointment booking
- ✅ Customer management system
- ✅ Real-time chat interactions
- ✅ Administrative dashboard

</td>
<td>

### 🔧 **Technical Excellence**
- ✅ Responsive cross-device design
- ✅ JWT authentication & security
- ✅ Docker containerization
- ✅ Modern tech stack (Next.js 15, React 19)
- ✅ Comprehensive API documentation
- ✅ Cloud-ready infrastructure

</td>
</tr>
</table>

---

<p align="center">
  <strong>Built with ❤️ using cutting-edge technologies for modern healthcare solutions</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Made_with-❤️-red?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Powered_by-OpenAI-412991?style=for-the-badge&logo=openai" />
  <img src="https://img.shields.io/badge/Built_for-Healthcare-green?style=for-the-badge" />
</p>

</div>