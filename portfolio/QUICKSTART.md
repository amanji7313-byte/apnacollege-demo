# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## 🚀 Run the Portfolio

```bash
cd portfolio
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## ✏️ Make It Yours (5 Essential Changes)

### 1. Your Name (30 seconds)
**File**: `app/components/Hero.tsx` (Line 10)
```tsx
Hello, I'm [Your Name]
```

### 2. Your Title (30 seconds)
**File**: `app/components/Hero.tsx` (Line 13)
```tsx
Full Stack Developer & Designer
```

### 3. Your Bio (2 minutes)
**File**: `app/components/About.tsx` (Lines 15-25)
- Replace the two paragraphs with your story

### 4. Your Contact Info (1 minute)
**File**: `app/components/Contact.tsx`
- Line 48: Your email
- Line 58: Your phone
- Line 68: Your location

### 5. Your Social Links (1 minute)
**File**: `app/components/Footer.tsx` (Lines 5-8)
- Update GitHub, LinkedIn, Twitter URLs

## 🎨 Optional Enhancements

### Add Your Projects
**File**: `app/components/Projects.tsx`
- Replace the example projects with your real projects
- Update titles, descriptions, and tech tags

### Add Your Skills
**File**: `app/components/Skills.tsx`
- Update the skills list with your technologies

### Add Your Photo
1. Add your photo to `public/photo.jpg`
2. See `CUSTOMIZATION_GUIDE.md` for code to add it

## 📦 Deploy to Vercel (2 minutes)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your portfolio is live! 🎉

## 📚 More Information

- **Full customization**: See `CUSTOMIZATION_GUIDE.md`
- **Technical details**: See `README.md`
- **Build for production**: `npm run build`

## 🆘 Common Issues

**Port already in use?**
```bash
# Kill the process on port 3000
npx kill-port 3000
# Then run again
npm run dev
```

**Build errors?**
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

**Styling not working?**
- Make sure you didn't modify `app/globals.css` base imports
- Check that Tailwind classes are spelled correctly

---

Need help? Check the README.md or open an issue on GitHub.
