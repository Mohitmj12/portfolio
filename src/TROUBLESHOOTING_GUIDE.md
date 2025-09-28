# Troubleshooting Guide

## VS Code CSS Warnings

If you see red squiggly lines or warnings in your `globals.css` file about "Unknown at rule", this is normal when using Tailwind CSS v4. Here's how to fix it:

### Method 1: Use the VS Code Settings (Recommended)
I've created `.vscode/settings.json` and `.vscode/css_custom_data.json` files that should automatically fix these warnings.

**To apply these settings:**
1. Close and reopen VS Code
2. Reload the window: `Ctrl+Shift+P` → "Developer: Reload Window"

### Method 2: Install Tailwind CSS IntelliSense Extension
1. Open VS Code Extensions panel (`Ctrl+Shift+X`)
2. Search for "Tailwind CSS IntelliSense"
3. Install the official extension by Tailwind Labs
4. Reload VS Code

### Method 3: Disable CSS Validation (Quick Fix)
Add this to your VS Code settings:
```json
{
  "css.validate": false
}
```

## Common Development Issues

### Issue: Website shows only small image and "Start Collaboration"
**Cause:** Opening HTML files directly instead of using development server
**Solution:** Always run `npm run dev` and use `http://localhost:5173`

### Issue: "Cannot resolve module" errors
**Cause:** Missing dependencies
**Solution:** 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind styles not working
**Cause:** Incorrect Tailwind setup
**Solution:** Make sure you have:
- `@tailwindcss/vite` in devDependencies
- Tailwind plugin in `vite.config.ts`
- CSS imports in `main.tsx`

### Issue: Port 5173 already in use
**Solution:** Vite will automatically use the next available port (5174, 5175, etc.)

### Issue: Hot reload not working
**Solution:**
1. Check terminal for errors
2. Try `Ctrl+C` to stop server, then `npm run dev` again
3. Clear browser cache (`Ctrl+F5`)

## Fixing CSS Warnings Manually

If the automatic fixes don't work, you can manually disable CSS validation:

1. Open VS Code Settings (`Ctrl+,`)
2. Search for "css validate"
3. Uncheck "CSS › Validate: Enable"
4. Search for "css custom data"
5. Add path to `.vscode/css_custom_data.json`

## Environment Check

Run these commands to verify your setup:
```bash
node --version    # Should be 18+
npm --version     # Should be 9+
npm list          # Shows installed packages
```

## Still Having Issues?

1. **Check the terminal** - Look for specific error messages
2. **Clear everything and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   npm install
   npm run dev
   ```
3. **Browser cache** - Hard refresh with `Ctrl+F5`
4. **Try different browser** - Test in Chrome, Firefox, Edge
5. **Check file paths** - Ensure all files are in correct locations

The CSS warnings are cosmetic - your website will work perfectly even with these warnings showing in VS Code!