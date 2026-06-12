# 🚀 WheelBro - Full-Stack Vehicle & Gear Platform

WheelBro is a premium, full-stack web application for vehicle comparison, AI-powered recommendations, and riding gear discovery. Built with a modern glassmorphic design and a robust Spring Boot micro-architecture.

## ✨ Features

- 🏎️ **Vehicle Discovery**: Explore a vast catalog of motorcycles and cars with detailed specifications.
- 🤖 **AI Recommendations**: Get personalized vehicle suggestions powered by Google Gemini AI.
- ⚖️ **Comparison Engine**: Side-by-side comparison of multiple vehicles.
- 🛡️ **Gear Catalog**: Curated selection of high-quality riding gear (Helmets, Jackets, Gloves).
- 🔐 **Secure Auth**: Role-based access control, JWT authentication, and email verification.
- 🐳 **Docker Ready**: Fully containerized environment for seamless deployment.

## 🛠️ Technology Stack

- **Frontend**: Angular 18+, Vanilla CSS (Glassmorphism), RxJS.
- **Backend**: Spring Boot 3.x, Spring Security, Spring Data JPA.
- **Database**: MySQL 8.0.
- **AI Integration**: Google Gemini 1.5 Flash API.
- **Email Service**: Spring Boot Mail (SMTP) with Google App Passwords.
- **DevOps**: Docker, Docker Compose.

## 🚀 Quick Start (Docker)

The easiest way to run the entire stack is using Docker Compose.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/KALYANKARSAICHARAN/wheelbro.git
   cd wheelbro
   ```

2. **Configure Environment**:
   Copy `.env.example` to `.env` and fill in your API keys:
   ```bash
   cp .env.example .env
   ```

3. **Start Services**:
   ```bash
   docker compose up -d
   ```

The application will be available at:
- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:8080/api`

## 📋 Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local frontend dev)
- JDK 17+ (for local backend dev)
- Google Gemini API Key

## 🏗️ Project Structure

```text
.
├── WheelBro-Frontend/      # Angular source code
├── WheelBro-Backend/       # Spring Boot source code
├── docker-compose.yml      # Infrastructure orchestration
├── init-db.sql             # Database initialization script
└── .env.example            # Environment variables template
```

## 📝 Setup Guides

Detailed guides are available in the repository:
- [Complete Setup Guide](COMPLETE_SETUP_GUIDE.md)
- [Deployment Instructions](DEPLOYMENT_SETUP.md)
- [Gemini AI Configuration](GEMINI_API_SETUP.md)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---
Built with ❤️ by [Sai Charan](https://github.com/KALYANKARSAICHARAN)
