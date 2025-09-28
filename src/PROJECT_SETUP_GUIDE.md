# Portfolio Project Setup Guide

## 🚀 Quick Start Instructions

Follow these steps to get your portfolio running locally:

### Prerequisites
- **Node.js** (version 18 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **VS Code** (recommended) - Download from [code.visualstudio.com](https://code.visualstudio.com/)
- **Git** (optional) - Download from [git-scm.com](https://git-scm.com/)

### Step 1: Download & Extract
1. Download all project files as a ZIP or clone the repository
2. Create a new folder called `mohit-portfolio`
3. Extract/copy all files into this folder
4. **Important**: Maintain the exact folder structure shown below

### Step 2: Open in VS Code
1. Open VS Code
2. File → Open Folder → Select your `mohit-portfolio` folder
3. VS Code will automatically detect the project and suggest extensions

### Step 3: Install Dependencies
Open terminal in VS Code (`Ctrl+`` or Terminal → New Terminal) and run:
```bash
npm install
```

**If you get errors, try:**
```bash
npm install --legacy-peer-deps
```

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Open in Browser
- Open your browser
- Go to: `http://localhost:5173`
- Your portfolio should now be fully visible with all animations and interactions!

## 🔧 Troubleshooting

### Issue: "Command not found: npm"
**Solution:** Install Node.js from [nodejs.org](https://nodejs.org/)

### Issue: Dependencies won't install
**Solutions:**
```bash
# Try these one by one:
npm cache clean --force
npm install --legacy-peer-deps
npm install --force
```

### Issue: Port 5173 is in use
**Solution:** The terminal will show an alternative port (like 5174)

### Issue: Only showing small image/text
**Cause:** You're opening the HTML file directly instead of using the development server
**Solution:** Always use `npm run dev` and access via `http://localhost:5173`

## 📁 Required File Structure
```
mohit-portfolio/
├── package.json          ← Essential for dependencies
├── vite.config.ts        ← Build configuration
├── tsconfig.json         ← TypeScript configuration
├── index.html            ← Entry point
├── main.tsx              ← React app starter
├── App.tsx               ← Main component
├── styles/
│   └── globals.css       ← All styling
├── components/           ← All React components
├── public/               ← Static assets
└── node_modules/         ← Created after npm install
```

## 🚀 Building for Production
When ready to deploy:
```bash
npm run build
```
This creates a `dist/` folder with optimized files for hosting.

## 📝 Common Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 💡 Tips
1. **Always use the development server** - Never open HTML files directly
2. **Keep terminal open** - The dev server needs to keep running
3. **Check the terminal** - It shows the correct URL to open
4. **Hot reload** - Changes save automatically while dev server runs

## 🆘 Still Having Issues?
1. Make sure Node.js is installed: `node --version`
2. Check if you're in the right folder: `ls` (Mac/Linux) or `dir` (Windows)
3. Verify package.json exists in your current directory
4. Try deleting `node_modules` folder and running `npm install` again

Your portfolio is a React application that needs to be compiled and served - it won't work by simply opening the HTML file!