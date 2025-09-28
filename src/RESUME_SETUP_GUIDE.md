# Resume Download Setup Guide

This guide explains how the resume download functionality works and how to add your own resume file.

## How It Works

The resume download functionality is implemented in two main components:

### 1. HeroSection (`/components/HeroSection.tsx`)
- Contains the main "Download Resume" button in the hero section
- Uses a `downloadResume()` function to trigger the file download

### 2. Navigation (`/components/Navigation.tsx`)  
- Contains a "Resume" button in the desktop navigation
- Contains a "Download Resume" option in the mobile menu
- Uses the same download functionality

## Implementation Details

### Download Function
```javascript
const downloadResume = () => {
  const link = document.createElement('a');
  link.href = '/resume.pdf'; // Path to resume file in public directory
  link.download = 'Mohit_Joshi_Resume.pdf'; // Downloaded filename
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
```

### How It Works:
1. **Creates a temporary link element** with the resume file path
2. **Sets the download attribute** to specify the downloaded filename
3. **Programmatically clicks the link** to trigger download
4. **Cleans up** by removing the temporary link element

## Adding Your Resume

### Step 1: Prepare Your Resume
1. **Export your resume as a PDF file**
   - Recommended format: PDF (for best compatibility)
   - Optimal file size: Under 5MB
   - Suggested filename: `resume.pdf`

### Step 2: Add Resume to Project
1. **Place your resume file** in the `/public/` directory
2. **Name the file** `resume.pdf` (or update the path in the code)
3. **File structure should look like:**
   ```
   /public/
   ├── resume.pdf          ← Your resume file goes here
   ├── logos/
   └── other files...
   ```

### Step 3: Customize Download Settings (Optional)

If you want to customize the download, you can modify these parts in both `HeroSection.tsx` and `Navigation.tsx`:

#### Change the file path:
```javascript
link.href = '/your-resume-filename.pdf'; // Change this if using different filename
```

#### Change the downloaded filename:
```javascript
link.download = 'Your_Name_Resume.pdf'; // This is what users will see when downloading
```

#### Example customization:
```javascript
const downloadResume = () => {
  const link = document.createElement('a');
  link.href = '/mohit-joshi-resume-2024.pdf'; // Your actual file path
  link.download = 'Mohit_Joshi_Data_Analyst_Resume_2024.pdf'; // More descriptive name
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
```

## File Naming Best Practices

### For the file in /public/:
- Use lowercase and hyphens: `resume.pdf`, `mohit-joshi-resume.pdf`
- Avoid spaces and special characters
- Keep it simple and memorable

### For the download filename:
- Use descriptive names: `Mohit_Joshi_Resume.pdf`
- Include your name and role: `Mohit_Joshi_Data_Analyst_Resume.pdf`
- Use underscores instead of spaces
- Include year if relevant: `Mohit_Joshi_Resume_2024.pdf`

## Testing the Download

After adding your resume:

1. **Start your development server**
2. **Navigate to your portfolio website**
3. **Click the "Download Resume" button** in either:
   - Hero section (main button)
   - Navigation bar (desktop "Resume" button)
   - Mobile menu ("Download Resume" option)
4. **Verify the file downloads correctly** with the expected filename

## Troubleshooting

### Resume not downloading?
- Check that the file exists in `/public/resume.pdf`
- Verify the file path in the code matches your actual filename
- Make sure the file isn't corrupted or too large

### Wrong filename when downloading?
- Update the `link.download` property in the `downloadResume` function
- Remember to update it in both `HeroSection.tsx` and `Navigation.tsx`

### File not accessible?
- Ensure the file is in the `/public/` directory (not `/src/` or other folders)
- Public directory files are served directly by the web server
- File permissions should allow reading

## Security Notes

- Files in `/public/` are publicly accessible
- Anyone with the direct URL can access your resume
- This is normal and expected behavior for a portfolio website
- Don't put sensitive information in the public directory

## Alternative Approaches

### External Hosting
If you prefer to host your resume externally:

```javascript
const downloadResume = () => {
  window.open('https://your-cloud-storage.com/resume.pdf', '_blank');
};
```

### Different File Formats
While PDF is recommended, you can use other formats:
- `.pdf` - Best compatibility and formatting
- `.docx` - Microsoft Word format
- `.doc` - Older Word format (not recommended)

## Current Implementation Status

✅ **Hero Section** - Download button with full functionality  
✅ **Desktop Navigation** - Resume button in top nav  
✅ **Mobile Navigation** - Download option in mobile menu  
✅ **Download Function** - Programmatic file download  
⏳ **Resume File** - Add your actual resume to `/public/resume.pdf`

## Next Steps

1. Replace `/public/resume.pdf` with your actual resume
2. Test the download functionality
3. Customize the downloaded filename if desired
4. Update this guide if you make any modifications