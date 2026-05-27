# 🚀 WheelBro Deployment & Environment Setup Guide

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Production Deployment](#production-deployment)
3. [Environment Variables Reference](#environment-variables-reference)
4. [Docker Deployment](#docker-deployment)
5. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Quick Start (Windows)

**1. Get Gemini API Key**
- Visit: https://makersuite.google.com/app/apikey
- Create new project and copy your API key

**2. Run Setup Script**
```bash
cd WheelBro-Backend/wheel_backend
setup-gemini.cmd YOUR_API_KEY_HERE
```

Or manually set environment variable:
```bash
set GEMINI_API_KEY=YOUR_API_KEY_HERE
mvnw.cmd spring-boot:run
```

**3. Frontend (in separate terminal)**
```bash
cd WheelBro-Frontend
npm install
npm start   # Runs on http://localhost:4300
```

**4. Access Application**
- Frontend: http://localhost:4300
- Admin: http://localhost:4300/admin
- H2 Console: http://localhost:8080/h2-console

---

### Quick Start (Mac/Linux)

```bash
# Set API key
export GEMINI_API_KEY=YOUR_API_KEY_HERE

# Run backend
cd WheelBro-Backend/wheel_backend
./mvnw spring-boot:run

# In another terminal, run frontend
cd WheelBro-Frontend
npm install
npm start
```

---

## Production Deployment

### Option 1: Docker (Recommended)

**Dockerfile** (create in `WheelBro-Backend/wheel_backend/`)
```dockerfile
FROM amazoncorretto:21-alpine-jdk
WORKDIR /app

# Copy Maven wrapper and pom
COPY mvnw .
COPY mvnw.cmd .
COPY pom.xml .
COPY .mvn .mvn

# Build application
RUN chmod +x mvnw
RUN ./mvnw clean package -DskipTests -P prod

# Run application
EXPOSE 8080
CMD ["java", "-Dspring.profiles.active=prod", \
     "-Dai.gemini.api-key=${GEMINI_API_KEY}", \
     "-jar", "target/wheel_backend-0.0.1-SNAPSHOT.jar"]
```

**Build Image**
```bash
docker build -t wheelbro-backend:latest .
```

**Run Container with Gemini Key**
```bash
docker run -p 8080:8080 \
  -e GEMINI_API_KEY=YOUR_API_KEY \
  -e DB_URL=jdbc:h2:file:/data/wheelbro \
  -v wheelbro-data:/data \
  wheelbro-backend:latest
```

### Option 2: Docker Compose

**docker-compose.yml** (in project root)
```yaml
version: "3.8"

services:
  backend:
    build: ./WheelBro-Backend/wheel_backend
    ports:
      - "8080:8080"
    environment:
      GEMINI_API_KEY: ${GEMINI_API_KEY}
      SPRING_PROFILES_ACTIVE: prod
      DB_URL: jdbc:h2:file:/data/wheelbro
    volumes:
      - wheelbro-data:/data
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/api/auth/me"]
      interval: 30s
      timeout: 10s
      retries: 3

  frontend:
    build: ./WheelBro-Frontend
    ports:
      - "4300:80"
    depends_on:
      - backend
    environment:
      API_URL: http://backend:8080/api

volumes:
  wheelbro-data:
```

**Deploy with Compose**
```bash
export GEMINI_API_KEY=YOUR_API_KEY
docker-compose up -d
```

---

## Environment Variables Reference

### Backend (Java Spring Boot)

| Variable | Purpose | Example | Required |
|----------|---------|---------|----------|
| **GEMINI_API_KEY** | Google Gemini API Key | `AIzaSy_...` | ✅ Yes |
| **SPRING_PROFILES_ACTIVE** | Spring profile | `prod` or `dev` | ❌ No (default: dev) |
| **DB_URL** | Database URL | `jdbc:h2:file:./data/wheelbro` | ❌ No |
| **DB_USERNAME** | DB Username | `sa` | ❌ No |
| **DB_PASSWORD** | DB Password | (empty) | ❌ No |

### Frontend (Angular)

| Variable | Purpose | Example | Required |
|----------|---------|---------|----------|
| **API_URL** | Backend API URL | `http://localhost:8080/api` | ✅ Yes (in prod) |
| **GEMINI_MODEL** | Gemini model name | `gemini-pro` | ❌ No (default: gemini-pro) |

---

## Environment Setup by Scenario

### Development (Windows Command Prompt)
```batch
@REM Set API key for current session
set GEMINI_API_KEY=YOUR_KEY_HERE
mvnw.cmd spring-boot:run
```

### Development (PowerShell)
```powershell
$env:GEMINI_API_KEY="YOUR_KEY_HERE"
./mvnw.cmd spring-boot:run
```

### Development (GitHub Actions)
```yaml
- name: Run Backend with Gemini
  env:
    GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
  run: |
    cd WheelBro-Backend/wheel_backend
    ./mvnw spring-boot:run
```

### Production (AWS EC2)
```bash
#!/bin/bash
export GEMINI_API_KEY=$(aws secretsmanager get-secret-value --secret-id wheelbro-gemini-key --query SecretString --output text)
export SPRING_PROFILES_ACTIVE=prod
java -jar wheel_backend.jar
```

### Production (Azure App Service)
1. Go to Azure Portal → App Service
2. Settings → Configuration → New application setting
3. Name: `GEMINI_API_KEY`
4. Value: (paste your key)
5. Save and restart

### Production (Kubernetes)
```yaml
apiVersion: v1
kind: Secret
metadata:
  name: gemini-secret
type: Opaque
stringData:
  api-key: YOUR_API_KEY_HERE
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: wheelbro-config
data:
  SPRING_PROFILES_ACTIVE: prod
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: wheelbro-backend
spec:
  template:
    spec:
      containers:
      - name: backend
        image: wheelbro-backend:latest
        env:
        - name: GEMINI_API_KEY
          valueFrom:
            secretKeyRef:
              name: gemini-secret
              key: api-key
        - name: SPRING_PROFILES_ACTIVE
          valueFrom:
            configMapKeyRef:
              name: wheelbro-config
              key: SPRING_PROFILES_ACTIVE
```

---

## Verification Checklist

After deployment, verify the following:

### Backend Health
```bash
# Check if backend is running
curl http://localhost:8080/api/auth/me

# Should return (if not logged in):
# {"error":"Unauthorized"}

# Check Gemini is initialized
curl -X POST http://localhost:8080/api/ai/recommendations \
  -H "Content-Type: application/json" \
  -d '{"prompt":"test"}'
```

### Frontend Health
```bash
# Open browser
http://localhost:4300

# Should load without errors
# Check console for any API errors
```

### Environment Variables
```bash
# Verify API key is loaded
echo %GEMINI_API_KEY%  # Windows
echo $GEMINI_API_KEY   # Mac/Linux
```

---

## Troubleshooting

### "Invalid API Key" Error
**Solution:**
1. Verify key at https://makersuite.google.com/app/apikey
2. Check for trailing/leading whitespace
3. Regenerate new key if old one disabled

### "Gemini API Rate Limited"
**Solution:**
1. Wait 60 seconds before retrying
2. Check quota at https://console.cloud.google.com
3. Upgrade to paid plan if needed

### Backend Won't Start
**Solution:**
```bash
# Check if port 8080 is in use
# Windows
netstat -ano | findstr :8080

# Kill process (replace PID)
taskkill /PID 1234 /F

# Clear Maven cache
mvnw.cmd clean

# Try again
mvnw.cmd spring-boot:run
```

### API Key Not Loading
**Solution:**
1. Verify variable name is exactly `GEMINI_API_KEY`
2. Check Spring profile is set correctly
3. Look at application logs for `ai.gemini.api-key=`
4. Restart application after setting variable

---

## Security Best Practices

✅ **DO:**
- Store API keys in environment variables
- Use secrets management (AWS/Azure/K8s secrets)
- Rotate keys regularly
- Enable API key restrictions
- Use different keys for dev/prod

❌ **DON'T:**
- Hardcode keys in properties files
- Commit keys to git
- Share keys via chat/email
- Use same key for multiple environments

---

## Next Steps

1. **Get API Key**: https://makersuite.google.com/app/apikey
2. **Set Environment Variable**: `GEMINI_API_KEY=YOUR_KEY`
3. **Start Backend**: `mvnw.cmd spring-boot:run` (Windows) or `./mvnw spring-boot:run` (Mac/Linux)
4. **Verify**: `curl http://localhost:8080/api/auth/me`
5. **Deploy**: Use Docker/Kubernetes for production

---

**Questions?** Check:
- [GEMINI_API_SETUP.md](./GEMINI_API_SETUP.md) for detailed Gemini setup
- Backend logs: `WheelBro-Backend/wheel_backend/target/logs/`
- Google AI documentation: https://ai.google.dev
