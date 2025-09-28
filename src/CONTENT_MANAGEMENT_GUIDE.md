# Portfolio Content Management Guide

## 🚀 Quick Start

Your portfolio uses a simple content management system. All content is controlled through the `/content-config.ts` file. No coding knowledge required!

## 📝 How to Update Content

### 1. Personal Information
Edit the `personalInfo` object in `/content-config.ts`:

```typescript
export const personalInfo = {
  name: "Your Name",
  tagline: "Your Professional Title",
  rotatingWords: ["Skill 1", "Skill 2", "Skill 3"],
  location: "Your Location",
  email: "your.email@example.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername"
};
```

### 2. Adding/Removing Projects
Edit the `projects` array in `/content-config.ts`:

```typescript
{
  id: 5, // Unique number
  title: 'Your Project Name',
  subtitle: 'Project Type',
  description: 'Detailed description of your project...',
  role: 'Your Role',
  tools: ['Technology 1', 'Technology 2', 'Technology 3'],
  results: 'Key achievements or metrics',
  demoUrl: 'https://your-demo-link.com',
  codeUrl: 'https://github.com/your-repo',
  videoUrl: 'https://your-video-url.mp4', // ⭐ NEW: Add demo videos!
  style: 'navan' // or 'mesh' - alternates automatically
}
```

### 3. Managing Skills
Skills are organized by categories. Edit the `skillCategories` array:

```typescript
{
  category: 'Your Skill Category',
  skills: [
    { 
      name: 'Skill Name', 
      proficiency: 85, // 0-100
      icon: 'Code', // Lucide icon name
      color: 'from-blue-500 to-blue-700' // Tailwind gradient
    }
  ]
}
```

### 4. Education & Experience
Edit the `education` array to add/remove entries:

```typescript
{
  type: 'education', // 'education', 'certification', or 'experience'
  title: 'Degree/Position Title',
  institution: 'Institution Name',
  period: 'Year Range',
  description: 'Description of your achievements...'
}
```

## 🎥 Adding Project Videos

### Video Requirements:
- **Format**: MP4 (recommended), WebM, or OGV
- **Quality**: 1080p recommended
- **Size**: Under 50MB for best performance
- **Duration**: 10-30 seconds optimal
- **Content**: Show your project in action

### Where to Host Videos:
1. **GitHub**: Upload to your repository (if under 25MB)
2. **Cloud Storage**: AWS S3, Google Cloud, Azure
3. **CDN**: Cloudinary, AWS CloudFront
4. **Video Platforms**: YouTube, Vimeo (use direct video URLs)

### Adding Video URLs:
1. Upload your video to your chosen platform
2. Get the direct video URL (must end in .mp4, .webm, etc.)
3. Add the URL to the `videoUrl` field in your project
4. Leave empty (`''`) if no video available

Example:
```typescript
videoUrl: 'https://your-cloud-storage.com/path/to/video.mp4'
```

## 🎨 Customizing Design

### Theme Colors
Edit the `themeConfig` section to customize colors:

```typescript
export const themeConfig = {
  colors: {
    primary: '#your-color',
    secondary: '#your-color',
    accent: '#your-color',
    gradient: {
      navan: 'from-color-1 via-color-2 to-color-3',
      mesh: 'from-color-1 via-color-2 to-color-3'
    }
  }
}
```

## 📱 Mobile Responsiveness

Your portfolio is automatically responsive! The design adapts to:
- **Desktop**: Full layout with side-by-side content
- **Tablet**: Stacked layout with larger touch targets
- **Mobile**: Single column with mobile-optimized navigation

## 🛠️ Content Management Features

### Easy Content Editor (Visual Interface)
Click the settings icon (⚙️) in the bottom-right corner to access:
- Visual project editor
- Skill management interface
- Personal information forms
- Theme customization options

### Quick Updates
1. **Adding Projects**: Use the "Add Project" button in the content manager
2. **Removing Projects**: Click the trash icon next to any project
3. **Editing Skills**: Update proficiency levels and add new skills
4. **Personal Info**: Edit contact information and social links

## 🚨 Troubleshooting

### Videos Not Playing
- Check if the video URL is accessible
- Ensure the URL ends with a video file extension
- Test the URL in a browser first
- Consider compressing large video files

### Content Not Updating
- Make sure to save the `/content-config.ts` file
- Refresh the browser page
- Check for any syntax errors in the config file

### Mobile Issues
- The site is responsive by default
- Test on actual devices for best results
- All hover effects work as tap interactions on mobile

## 💡 Pro Tips

1. **Video Performance**: Compress videos using tools like HandBrake or online compressors
2. **SEO Optimization**: Use descriptive project titles and descriptions
3. **Regular Updates**: Keep your portfolio fresh with new projects and skills
4. **Testing**: Always test video URLs before adding them
5. **Backups**: Keep a backup of your `/content-config.ts` file

## 📞 Need Help?

If you need assistance:
1. Check this guide first
2. Verify your content syntax in `/content-config.ts`
3. Test changes one at a time
4. Use the visual content manager for easier updates

---

**Happy portfolio building! 🎉**