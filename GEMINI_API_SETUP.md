# 🔑 Gemini API Setup Guide for WheelBro

## Overview
WheelBro supports both **Backend Proxy (Recommended)** and **Direct Gemini API** for AI features. This guide shows how to configure either approach.

---

## 🏗️ Architecture Options

### **Option 1: Backend Proxy (Recommended for Production)**
```
Frontend → Backend (/api/ai/*) → Gemini API
```
**Advantages:**
- ✅ API key never exposed to frontend
- ✅ Better security & rate limiting control
- ✅ Centralized request validation
- ✅ Easy to switch AI providers later

**Setup:** Add to `application.properties`:
```properties
ai.gemini.api-key=YOUR_API_KEY
ai.gemini.model=gemini-1.5-flash
ai.mock-responses.enabled=true
```

### **Option 2: Direct Frontend API (Development Only)**
```
Frontend → Gemini API (via environment config)
```
**Disadvantages:**
- ❌ API key visible in frontend code
- ❌ Not recommended for production
- ❌ Rate limited per user/IP

**Setup:** Not recommended. Use Option 1 instead.

---

## 📝 Step-by-Step: Backend Proxy Setup

### **1. Get Free Gemini API Key**

1. Visit: https://makersuite.google.com/app/apikey
2. Click **"Create API Key in new project"**
3. Copy your API key (looks like: `AIzaSy...`)
4. Keep it safe!

### **2. Configure Backend**

**Windows/Development:**
1. Stop backend: Press `Ctrl+C` in terminal
2. Edit `WheelBro-Backend/wheel_backend/src/main/resources/application.properties`
3. Add:
```properties
ai.gemini.api-key=AIzaSy_YOUR_KEY_HERE
ai.gemini.model=gemini-1.5-flash
ai.mock-responses.enabled=true
```
4. Save file
5. Restart backend:
```bash
cd WheelBro-Backend/wheel_backend
./mvnw.cmd spring-boot:run
```

**Docker/Production:**
Use environment variable instead:
```bash
export AI_GEMINI_API_KEY=YOUR_KEY
java -jar wheel_backend.jar --ai.gemini.api-key=${AI_GEMINI_API_KEY}
```

### **3. Test Gemini Integration**

**Via cURL:**
```bash
# Test recommendations
curl -X POST http://localhost:8080/api/ai/recommendations \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Best budget smartphones under 30000 rupees"}'

# Response should include real Gemini data
```

**In Browser:**
1. Open Admin Dashboard: http://localhost:4300/admin
2. Navigate to any comparison page
3. AI suggestions should use real Gemini responses

---

## 🔧 Environment Configuration

### **Frontend: Angular Environment Files**

**Development** (`environment.ts`):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  geminiApiKey: '', // Empty - use backend proxy
  geminiModel: 'gemini-1.5-flash',
  useAiProxy: true // Prefer backend proxy
};
```

**Production** (`environment.prod.ts`):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://wheelbro-api.example.com/api',
  geminiApiKey: '', // Never store keys in frontend!
  geminiModel: 'gemini-1.5-flash',
  useAiProxy: true // Always use backend proxy
};
```

### **Backend: Spring Boot Properties**

**development** (`application.properties`):
```properties
ai.gemini.api-key=YOUR_DEV_KEY
ai.gemini.model=gemini-1.5-flash
ai.mock-responses.enabled=true
app.init.enabled=true
```

**production** (`application-prod.properties`):
```properties
ai.gemini.api-key=${AI_GEMINI_API_KEY}
ai.gemini.model=gemini-1.5-flash
ai.mock-responses.enabled=false
app.init.enabled=false
```

---

## 🧪 Fallback Behavior

WheelBro implements intelligent fallback:

```
Try Backend Proxy (/api/ai)
  ↓ (if fails)
Try Gemini Direct API (if key configured)
  ↓ (if fails)
Use Mock Responses (always available)
```

**When each layer activates:**
- **Proxy**: If backend running and Gemini key configured
- **Gemini Direct**: If frontend has key AND backend unavailable
- **Mock**: If all above fail (development fallback)

---

## 🚨 API Rates & Limits

### **Gemini Free Tier (as of 2024)**
- 🟢 60 requests per minute
- 🟢 Unlimited daily requests
- 🟢 Perfect for small apps

### **Best Practices**
1. ✅ Use backend proxy to control rate limiting
2. ✅ Cache responses when possible
3. ✅ Monitor usage via Google Cloud Console
4. ✅ Set up alerts for quota issues

---

## 🔐 Security Best Practices

### **DO:**
- ✅ Keep API key in backend only
- ✅ Use environment variables for keys
- ✅ Rotate keys regularly
- ✅ Enable API key restrictions in Cloud Console

### **DON'T:**
- ❌ Never commit keys to git
- ❌ Never expose key in frontend code
- ❌ Don't use same key for dev/prod
- ❌ Don't share keys via Slack/email

---

## 🧑‍💻 Update AI Service (Already Done)

The `AiService` loads configuration from environment:

```typescript
constructor(private http: HttpClient) {
  this.geminiApiKey = environment.geminiApiKey || '';
  this.geminiModel = environment.geminiModel || 'gemini-1.5-flash';
}
```

**Three-tier fallback in `getRecommendation()`:**
1. Try `/api/ai/recommendations` (backend proxy)
2. If fails, try direct Gemini API (if key exists)
3. If fails, use mock responses

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| **"Invalid API key"** | Check key format at makersuite.google.com |
| **"Quota exceeded"** | Wait 60 secs or upgrade to paid API |
| **"Network error"** | Verify backend running on :8080 |
| **"Mock responses only"** | Check API key in application.properties |
| **CORS error** | Verify backend CORS config |

---

## 📊 Monitoring

**Check what layer is active:**

```bash
# Check backend logs
tail -f ./logs/wheelbro.log | grep "Gemini"

# Test specific endpoint
curl -v -X POST http://localhost:8080/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello"}'

# Check Google Cloud usage
# https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] API key obtained from makersuite.google.com
- [ ] Backend has `ai.gemini.api-key` in application.properties
- [ ] Backend restarted (Ctrl+C and restart)
- [ ] Logs show "Gemini API initialized"
- [ ] Test endpoint returns real (non-mock) response
- [ ] Frontend shows source as "gemini" (not "mock")
- [ ] No keys in git repository

---

## 🚀 Next Steps

1. **Get API Key** → https://makersuite.google.com/app/apikey
2. **Update Backend** → Add key to application.properties
3. **Restart Backend** → Stop and start spring-boot:run
4. **Test** → Call /api/ai/recommendations endpoint
5. **Verify** → Check response includes Gemini data

---

## 📚 Reference Links

- **Gemini API Docs**: https://ai.google.dev/tutorials
- **API Key Setup**: https://makersuite.google.com/app/apikey
- **Rate Limits**: https://ai.google.dev/models/gemini#free-tier
- **Common Issues**: https://ai.google.dev/tutorials/rest_quickstart#troubleshooting

---

**Questions?** Check logs in `WheelBro-Backend/wheel_backend/target/logs/`
