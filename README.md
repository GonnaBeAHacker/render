# Simple Login Capture Site (Render Deployment Ready)

This project is **fully ready for GitHub + Render deployment**.

## 🚀 Features
- Landing page with a large button: **Continue to Receive Payment**
- Requests camera + location permission (browser-native)
- Captures a photo + GPS and sends to backend
- Saves:
  - Image → `/uploads/`
  - Location → `logs.txt`
- Simple login page (`login.html`)
- Fully working Node.js Express backend

---

## 🚀 Deploy on Render

### 1. Push this folder to GitHub  
Create a new GitHub repository and upload all files.

### 2. Go to Render  
https://render.com

### 3. Create a New Web Service  
Choose:
- **Build command:** `npm install`
- **Start command:** `npm start`
- Select **Free Tier**

### 4. Wait 30–45 seconds  
Render will generate a live URL like:

```
https://your-app.onrender.com
```

---

## 📁 Folder Structure

```
/uploads       → saved images
index.html     → landing page
login.html     → login screen
server.js      → backend API
package.json   → dependencies
logs.txt       → saved location logs
README.md      → documentation
```

---

Enjoy your deployment!
