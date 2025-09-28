# Download & Setup Guide

## 📥 How to Download and Run This Portfolio

### Option 1: Download ZIP File (Easiest)

1. **Download the Project**
   - Click "Download ZIP" or get all project files
   - Extract to a folder called `mohit-portfolio`

2. **Open in VS Code**
   - Open VS Code
   - File → Open Folder → Select `mohit-portfolio`
   - Trust the workspace when prompted

3. **Install Dependencies**
   - Open terminal in VS Code: `Ctrl+` (backtick)
   - Run: `npm install`
   - Wait for installation to complete

4. **Start the Development Server**
   - Run: `npm run dev`
   - Open browser to: `http://localhost:5173`

### Option 2: Using Git (Recommended for Developers)

```bash
# Clone the repository
git clone <repository-url>
cd mohit-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

## ✅ Verification Checklist

After setup, verify these files exist:

```
mohit-portfolio/
├── 📄 package.json           ← Dependencies list
├── 📄 vite.config.ts         ← Build configuration  
├── 📄 tsconfig.json          ← TypeScript config
├── 📄 index.html             ← Entry HTML file
├── 📄 main.tsx               ← React entry point
├── 📄 App.tsx                ← Main component
├── 📁 .vscode/               ← VS Code settings
│   ├── settings.json         ← Editor configuration
│   ├── css_custom_data.json  ← CSS IntelliSense
│   └── extensions.json       ← Recommended extensions
├── 📁 components/            ← All React components
├── 📁 styles/                ← CSS files
│   └── globals.css           ← Main stylesheet
├── 📁 public/                ← Static assets
└── 📁 node_modules/          ← Created after npm install
```

## 🔧 VS Code Setup

The project includes VS Code configuration that:
- ✅ Fixes Tailwind CSS v4 warnings
- ✅ Enables TypeScript IntelliSense
- ✅ Configures auto-formatting
- ✅ Suggests helpful extensions

**Extensions will be automatically recommended when you open the project!**

## 🚨 Common Setup Issues

### Issue: "npm command not found"
**Solution**: Install Node.js from [nodejs.org](https://nodejs.org/)

### Issue: CSS warnings in VS Code
**Solution**: Already fixed with included VS Code settings!

### Issue: Dependencies won't install
**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Try alternative install
npm install --legacy-peer-deps

# Or force install
npm install --force
```

### Issue: Port 5173 is busy
**Solution**: Vite will automatically use port 5174, 5175, etc.

### Issue: Website shows only basic HTML
**Cause**: Opening `index.html` directly instead of using dev server
**Solution**: Always use `npm run dev` command

## 🎯 What You Should See

When properly set up, you'll see:
- ✅ Full portfolio with smooth animations
- ✅ Interactive hover effects on projects
- ✅ Video backgrounds playing on hover
- ✅ Dark/light theme toggle working
- ✅ Responsive design on all devices
- ✅ All sections loading with content

## 🛟 Need Help?

1. **Check terminal for error messages**
2. **Verify Node.js version**: `node --version` (should be 18+)
3. **Clear browser cache**: `Ctrl+F5`
4. **Try different browser**: Chrome, Firefox, Edge
5. **Restart VS Code** after first installation

## 📞 Quick Fixes

**Complete Reset**:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall everything
npm install

# Start fresh
npm run dev
```

**Browser Issues**:
- Hard refresh: `Ctrl+F5`
- Clear cache and reload
- Try incognito/private mode

---

**Remember**: This is a React application that needs to be compiled and served through a development server. It won't work by simply opening HTML files in a browser!