# Mohit Joshi - Portfolio Website

A modern, interactive portfolio website built with React, TypeScript, and Tailwind CSS featuring smooth animations, immersive design elements, and a professional showcase of skills and projects.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)

### Installation & Setup

1. **Download or Clone the Project**
   ```bash
   # If using Git
   git clone <repository-url>
   cd mohit-portfolio
   
   # Or download and extract the ZIP file
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - Your portfolio will be live with hot reload!

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 Features

- **Modern Design**: Apple-inspired premium design with smooth animations
- **Interactive Sections**: Hover effects, video backgrounds, and dynamic content
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Smooth Animations**: Powered by Motion (Framer Motion)
- **Professional Showcase**: Projects, certifications, education, and skills
- **Content Management**: Easy-to-edit content through configuration files

## 📁 Project Structure

```
mohit-portfolio/
├── public/                 # Static assets
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── figma/            # Figma-specific components
├── styles/               # CSS and styling
├── .vscode/              # VS Code configuration
├── guidelines/           # Project guidelines
├── App.tsx              # Main application component
├── main.tsx             # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Build configuration
└── tsconfig.json        # TypeScript configuration
```

## 🔧 Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **Motion** - Smooth animations and transitions
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icons
- **Recharts** - Interactive charts and graphs

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🎯 Customization

### Content Updates
Edit the configuration files in the project root:
- Update personal information
- Add/remove projects
- Modify skills and certifications
- Change theme colors

### Styling
- Modify `styles/globals.css` for global styles
- Update CSS custom properties for color themes
- Use Tailwind classes for component styling

## 🚨 Troubleshooting

### Common Issues

1. **Website shows only small image/text**
   - **Cause**: Opening HTML file directly
   - **Solution**: Always use `npm run dev` and access via `http://localhost:5173`

2. **Dependencies won't install**
   ```bash
   npm cache clean --force
   npm install --legacy-peer-deps
   ```

3. **VS Code shows CSS warnings**
   - The `.vscode/` folder contains settings to fix Tailwind CSS v4 warnings
   - Reload VS Code window: `Ctrl+Shift+P` → "Developer: Reload Window"

4. **Port 5173 is in use**
   - Vite will automatically use the next available port (5174, 5175, etc.)

### Reset Project
If you encounter persistent issues:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📚 Documentation

- [Setup Guide](PROJECT_SETUP_GUIDE.md)
- [Troubleshooting Guide](TROUBLESHOOTING_GUIDE.md)
- [Content Management](CONTENT_MANAGEMENT_GUIDE.md)
- [Video Setup](VIDEO_SETUP_GUIDE.md)

## 🤝 Support

If you encounter any issues:
1. Check the troubleshooting guide
2. Verify Node.js version: `node --version`
3. Clear browser cache with `Ctrl+F5`
4. Try in a different browser

## 📄 License

This project is for portfolio purposes. Feel free to use it as inspiration for your own portfolio!

---

**Note**: This is a React application that requires a development server to run properly. Never open the HTML files directly in a browser - always use `npm run dev`!