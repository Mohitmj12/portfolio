# Video Background Setup Guide

## How to Add Project Demo Videos

### 1. Video File Preparation

**Video Requirements:**
- **Format**: MP4 (H.264 codec recommended for best web compatibility)
- **Duration**: 10-30 seconds for optimal user experience
- **Resolution**: 1920x1080 (1080p) or 1280x720 (720p)
- **File Size**: Keep under 5MB per video for fast loading
- **Aspect Ratio**: 16:9 (recommended) or match your project screenshots

**Video Optimization Tips:**
```bash
# Using FFmpeg to optimize videos for web:
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -preset fast -c:a aac -b:a 128k -movflags +faststart output.mp4

# To reduce file size further:
ffmpeg -i input.mp4 -vf scale=1280:720 -c:v libx264 -crf 32 -preset fast -an -movflags +faststart output.mp4
```

### 2. File Structure

Create this folder structure in your project root:

```
public/
└── videos/
    ├── login-defect-demo.mp4
    ├── interview-prep-demo.mp4
    ├── financial-chatbot-demo.mp4
    ├── lexical-analyzer-demo.mp4
    └── netflix-clone-demo.mp4
```

### 3. Adding Your Videos

**Step 1: Place Video Files**
- Copy your optimized MP4 files to the `public/videos/` directory
- Use descriptive filenames that match the project IDs

**Step 2: Update Project Configuration**
The videos are already configured in the `InteractiveProjectShowcase.tsx`:

```typescript
const projects: Project[] = [
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection System',
    // ... other properties
    videoUrl: '/videos/fake-news-demo.mp4', // Your video file
    // ... rest of config
  },
  // ... other projects
];
```

**Step 3: Replace Video URLs**
Update the `videoUrl` properties with your actual video filenames:

```typescript
// Example with different video names:
videoUrl: '/videos/my-ml-project-demo.mp4',
videoUrl: '/videos/news-application-showcase.mp4',
videoUrl: '/videos/dashboard-overview.mp4',
videoUrl: '/videos/data-analysis-demo.mp4',
```

### 4. Video Behavior

**Automatic Playback:**
- Videos start playing when user hovers over project cards
- Videos pause and reset when hover ends
- Videos loop continuously while hovered
- Videos are muted by default (required for autoplay in browsers)

**Fallback System:**
- If video fails to load, animated gradient backgrounds are shown
- Loading spinner appears while video is loading
- Smooth transitions between video and fallback states

**Performance Features:**
- Videos use `preload="metadata"` for faster initial loading
- Only the hovered video plays, others remain paused
- Automatic error handling with graceful fallbacks

### 5. Video Content Suggestions

**What to Include in Demo Videos:**
- **Machine Learning Project**: Show the interface, data input, prediction results
- **Web Application**: Navigate through key features, user interactions
- **Dashboard**: Display different charts, filters, and data visualizations
- **Data Analysis**: Show data processing, visualizations, insights

**Recording Tips:**
- Use screen recording software (OBS, Loom, QuickTime)
- Record at consistent resolution (1080p recommended)
- Keep cursor movements smooth and purposeful
- Show the most impressive/visual aspects of your project
- Include brief text overlays if helpful

### 6. Alternative Video Hosting

**If files are too large for local hosting:**

```typescript
// Use external hosting (Vimeo, YouTube, etc.)
videoUrl: 'https://player.vimeo.com/external/VIDEO_ID.mp4?s=HASH',

// Or cloud storage (AWS S3, Cloudinary, etc.)
videoUrl: 'https://your-bucket.s3.amazonaws.com/videos/demo.mp4',
```

### 7. Testing Videos

**To test your video setup:**
1. Place video files in `public/videos/`
2. Update the `videoUrl` paths in the component
3. Restart your development server
4. Hover over project cards to see videos play
5. Check browser console for any video loading errors

**Common Issues:**
- **Videos not playing**: Check file paths and MIME types
- **Slow loading**: Optimize video file sizes
- **Autoplay blocked**: Ensure videos are muted
- **Format errors**: Use MP4 with H.264 codec

### 8. Performance Monitoring

**Monitor video performance:**
- Check network tab in DevTools for loading times
- Ensure videos don't exceed bandwidth limits
- Consider lazy loading for large video collections
- Use CDN for production deployments

---

## Example Video Implementation

Once you have videos in place, the component will automatically:
- Load videos when the component mounts
- Play videos on hover with smooth transitions
- Show loading indicators while videos load
- Fall back to animated gradients if videos fail
- Provide optimal user experience across all devices

The video system is fully responsive and works on both desktop and mobile devices, with appropriate touch event handling for mobile users.