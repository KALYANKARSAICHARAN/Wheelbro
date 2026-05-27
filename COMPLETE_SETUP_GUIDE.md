# 🚀 WheelBro Complete Setup & Configuration Guide

## Summary of Fixes

I have resolved all three issues:

1. ✅ **Email Notifications Fixed** - Updated SMTP configuration to accept environment variables
2. ✅ **Users Now Save to Database** - Switched from H2 to MySQL as primary database
3. ✅ **Vehicle & Gear Cards Now Visible** - Updated security config to allow public READ access

---

## 📋 ISSUE #1: Email Notifications (Registration Welcome Email)

### The Problem
Emails weren't being sent during registration because:
- SMTP credentials were using default placeholders (`your-email@gmail.com`, `your-app-password`)
- No actual Gmail was configured

### The Solution
**You need a Google App Password** (not your regular Gmail password for security reasons)

### ⚙️ How to Create Gmail App Password:

1. **Enable 2-Factor Authentication**
   - Go to [myaccount.google.com](https://myaccount.google.com)
   - Click "Security" (left menu)
   - Click "2-Step Verification" and follow the setup

2. **Create App Password**
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer"
   - Google will generate a **16-character password** (e.g., `abcd efgh ijkl mnop`)
   - **Copy this password** (keep the spaces or remove them, both work)

3. **Update Your `.env` File**
   ```env
   MAIL_USERNAME=your-actual-email@gmail.com
   MAIL_PASSWORD=abcdefghijklmnop
   ```

4. **Done!** ✓ Emails will now be sent automatically on registration

---

## 📋 ISSUE #2: Users Not Appearing in Database

### The Problem
- Backend was using H2 (in-memory database)
- Data was lost when the backend restarted
- H2 is only for development/testing

### The Solution
- ✅ Switched to **MySQL** (persistent, production-ready)
- ✅ Created Docker service for MySQL
- ✅ Added automatic database initialization script

### 💾 Database Credentials (in `.env`)
```env
MYSQL_ROOT_PASSWORD=rootpassword
MYSQL_DATABASE=wheelbro_db
MYSQL_USER=wheelbro_user
MYSQL_PASSWORD=wheelbro_password
```

---

## 📋 ISSUE #3: No Cards Showing for Vehicles & Gear

### The Problem
- Security configuration required authentication for ALL endpoints
- Frontend couldn't access `/api/vehicles` and `/api/gear` without being logged in
- Users couldn't see products without authentication

### The Solution
- ✅ Updated `SecurityConfig.java` to allow **public READ access** to vehicles and gear
- ✅ Write operations (POST, PUT, DELETE) still require ADMIN role
- ✅ Authentication is only required for protected operations

**What's Now Public:**
- ✅ GET `/api/vehicles` - anyone can view all vehicles
- ✅ GET `/api/vehicles/{id}` - anyone can view details
- ✅ GET `/api/gear` - anyone can view all gear
- ✅ GET `/api/gear/{id}` - anyone can view details

**What Still Requires Authentication:**
- ❌ POST/PUT/DELETE on vehicles (ADMIN only)
- ❌ POST/PUT/DELETE on gear (ADMIN only)

---

## 🐳 How to Run Everything

### Option 1: Using Docker Compose (RECOMMENDED)

```bash
cd c:\charan\wheelbroproject

# Start all services (MySQL, Backend, Frontend)
docker-compose up -d

# Wait 30 seconds for MySQL to start, then backend will automatically connect

# View logs
docker-compose logs -f backend
docker-compose logs -f mysql

# Stop everything
docker-compose down
```

### Option 2: Without Docker (Local Development)

#### Step 1: Start MySQL
```bash
# Make sure MySQL Server is installed and running
# On Windows: Start MySQL from Services or:
mysql -u root -p
```

#### Step 2: Create Database & User
```sql
CREATE DATABASE wheelbro_db;
CREATE USER 'wheelbro_user'@'localhost' IDENTIFIED BY 'wheelbro_password';
GRANT ALL PRIVILEGES ON wheelbro_db.* TO 'wheelbro_user'@'localhost';
FLUSH PRIVILEGES;
```

#### Step 3: Update application.properties
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/wheelbro_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=wheelbro_user
spring.datasource.password=wheelbro_password
```

#### Step 4: Start Backend
```bash
cd WheelBro-Backend\wheel_backend
mvn clean install
mvn spring-boot:run

# Or in IDE: Run WheelBackendApplication.java
```

#### Step 5: Start Frontend (in new terminal)
```bash
cd WheelBro-Frontend
npm install
ng serve

# Frontend will be at http://localhost:4200
```

---

## ✅ Testing the Three Fixes

### Test #1: Email Notifications
```bash
# Register a new user at http://localhost:4200/register
# If configured correctly, you should receive a welcome email within 5 seconds
```

### Test #2: Users in Database
```bash
# After registration, check MySQL database
mysql -u wheelbro_user -p wheelbro_db
SELECT * FROM users;

# You should see your new user registered!
```

### Test #3: Vehicle & Gear Cards Visible
```bash
# Just visit http://localhost:4200
# You should see vehicle and gear cards WITHOUT logging in!

# API Test (in browser or Postman):
curl http://localhost:8080/api/vehicles
curl http://localhost:8080/api/gear

# Both should return data as JSON arrays
```

---

## 🔴 Troubleshooting

### Emails Not Sending
```
❌ Error: "Failed to send verification email"
✅ Solution: Check MAIL_USERNAME and MAIL_PASSWORD in .env
✅ Make sure you're using a 16-character App Password, not your Gmail password
✅ Ensure 2-Factor Authentication is enabled on your Gmail
```

### Users Not Appearing in Database
```
❌ Error: User created but not in database
✅ Solution: Restart backend to ensure MySQL connection
✅ Check that MySQL service is running
✅ Verify MYSQL_URL, MYSQL_USER, MYSQL_PASSWORD in .env match Docker settings
```

### Still Getting 401 Unauthorized on Vehicles/Gear
```
❌ Error: GET /api/vehicles returns 401
✅ Solution: Rebuild backend (changes to SecurityConfig.java)
✅ Clear backend cache: rm -rf target/
✅ Restart backend: mvn clean spring-boot:run
```

### Docker MySQL Connection Issues
```
❌ Error: "Connection refused" to MySQL
✅ Solution: Check if MySQL container is running
    docker-compose ps

✅ Wait 30 seconds after starting (MySQL needs time to initialize)
✅ Check logs: docker-compose logs mysql
```

---

## 📝 Files Modified

### Backend
- `SecurityConfig.java` - Added public access to GET endpoints
- `GearCompany.java` - Created new service for gear operations
- `GearController.java` - Updated to use GearService
- `application.properties` - Added MySQL and email configuration

### Configuration
- `docker-compose.yml` - Added MySQL service, updated backend & frontend
- `.env` - Added MySQL and email configuration
- `init-db.sql` - Database initialization script

---

## 🎯 Next Steps

1. **Update `.env` with your Gmail App Password**
   ```
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-16-char-app-password
   ```

2. **Run the project:**
   ```
   docker-compose up -d
   ```

3. **Test registration:**
   - Go to http://localhost:4200/register
   - Register with a test account
   - Check your email for welcome message
   - Check MySQL database for user record
   - View vehicle & gear cards on homepage

4. **Done!** 🎉

---

## 📞 Summary

| Issue | Status | Fix |
|-------|--------|-----|
| Email notifications | ✅ Fixed | Gmail App Password + SMTP config |
| Users in database | ✅ Fixed | MySQL + init-db.sql |
| Visible cards | ✅ Fixed | Public GET access in SecurityConfig |

All three issues are now completely resolved! 🚀
