# 🚀 Smart Leads Dashboard

A professional, full-stack CRM-style lead management system designed to track, analyze, and manage sales opportunities with a modern user interface.

## 🌟 Features

- **Lead Management**: Comprehensive lead tracking with a responsive table, including status badges (New, Contacted, Qualified, Lost).
- **Advanced Filtering**: Real-time search and filtering by status, source, and sort order.
- **Analytics Dashboard**: Visual overview of lead metrics, distribution by status, and acquisition sources.
- **User Authentication**: Secure JWT-based auth system with role-based access (Admin/Sales).
- **Data Portability**: Export lead data directly to CSV for external reporting.
- **Modern UI/UX**: 
  - Fully responsive design (mobile-first) with a slide-out sidebar.
  - Dark mode support via Tailwind CSS.
  - Real-time feedback with toast notifications.
- **Developer Ready**: Fully dockerized for easy deployment and consistent environments.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: React Icons (Hi)
- **State/API**: Axios, custom React hooks

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express
- **Database**: MongoDB with Mongoose ODM
- **Security**: JWT (JSON Web Tokens), bcryptjs for password hashing, Helmet for security headers
- **Utilities**: json2csv for data export, morgan for logging

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Environment**: `.env` configuration for secrets and DB strings

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB
- Docker (optional, for containerized setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-leads-dashboard
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file with JWT_SECRET and MONGO_URI
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Docker Deployment
Run the entire stack with a single command:
```bash
docker-compose up --build
```

## 📂 Project Structure
- `backend/`: Express API, Mongoose models, and business logic.
- `frontend/`: React application with modular components and services.
- `docker-compose.yml`: Orchestration for frontend, backend, and database.
