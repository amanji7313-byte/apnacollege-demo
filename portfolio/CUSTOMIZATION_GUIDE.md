# Portfolio Customization Guide

This guide will help you personalize your portfolio with your own information.

## Quick Start Checklist

- [ ] Update your name and title
- [ ] Add your bio and experience
- [ ] List your skills
- [ ] Add your projects
- [ ] Update contact information
- [ ] Add social media links
- [ ] Replace placeholder photo
- [ ] Update page metadata

## Step-by-Step Customization

### 1. Hero Section (`app/components/Hero.tsx`)

**Line 10-12**: Update your name and title
```tsx
<h1>Hello, I'm [Your Name]</h1>
<p>Full Stack Developer & Designer</p>
<p>I create beautiful, functional...</p>
```

### 2. About Section (`app/components/About.tsx`)

**Lines 15-25**: Update your bio
```tsx
<p>I'm a passionate developer with...</p>
<p>When I'm not coding...</p>
```

**Lines 28-37**: Update your stats
```tsx
<span>5+ Years Experience</span>
<span>50+ Projects Completed</span>
```

**Lines 42-48**: Replace the placeholder with your photo
- Add your photo to the `public/` folder
- Update the component to use an Image component

### 3. Skills Section (`app/components/Skills.tsx`)

**Lines 4-18**: Update your skills by category
```tsx
const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', ...], // Add your skills
  },
  // Add more categories
];
```

### 4. Projects Section (`app/components/Projects.tsx`)

**Lines 3-48**: Replace with your actual projects
```tsx
const projects = [
  {
    title: 'Your Project Name',
    description: 'Project description...',
    tags: ['Tech1', 'Tech2', ...],
    gradient: 'from-blue-500 to-cyan-500',
  },
  // Add more projects
];
```

**Optional**: Add project links
- Add `link` property to each project
- Update the card to include a "View Project" button

### 5. Contact Section (`app/components/Contact.tsx`)

**Lines 48-50**: Update your email
```tsx
<p>your.email@example.com</p>
```

**Lines 58-60**: Update your phone
```tsx
<p>+1 (555) 123-4567</p>
```

**Lines 68-70**: Update your location
```tsx
<p>San Francisco, CA</p>
```

**Lines 13-17**: Connect to a real form backend
- Use services like Formspree, EmailJS, or your own API
- Update the `handleSubmit` function

### 6. Footer Section (`app/components/Footer.tsx`)

**Lines 5-8**: Update social media links
```tsx
const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/yourusername' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
  { name: 'Twitter', url: 'https://twitter.com/yourusername' },
  { name: 'Email', url: 'mailto:your.email@example.com' },
];
```

**Line 48**: Update copyright name
```tsx
<p>© {currentYear} Your Name. All rights reserved.</p>
```

### 7. Page Metadata (`app/layout.tsx`)

**Lines 17-20**: Update SEO information
```tsx
export const metadata: Metadata = {
  title: "Portfolio - Your Name",
  description: "Your professional description...",
};
```

### 8. Favicon

Replace `app/favicon.ico` with your own favicon.

## Color Customization

### Gradient Colors

The portfolio uses gradient colors throughout. You can customize them:

**Primary Gradient** (Blue to Purple):
- `from-blue-600 to-purple-600`
- Used in: headings, buttons, navigation

**Background Gradients**:
- `from-blue-50 via-white to-purple-50` (light mode)
- `from-zinc-900 via-zinc-900 to-zinc-800` (dark mode)

**Project Card Gradients**:
- `from-blue-500 to-cyan-500`
- `from-purple-500 to-pink-500`
- `from-orange-500 to-red-500`
- etc.

To change colors, replace the Tailwind color classes with your preferred colors.

## Adding Your Photo

1. Add your photo to `public/photo.jpg`
2. Update `app/components/About.tsx`:

```tsx
import Image from 'next/image';

// Replace the placeholder div with:
<div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 p-1">
  <div className="w-full h-full rounded-2xl overflow-hidden">
    <Image
      src="/photo.jpg"
      alt="Your Name"
      width={500}
      height={500}
      className="w-full h-full object-cover"
    />
  </div>
</div>
```

## Adding Project Images

1. Add project images to `public/projects/`
2. Update `app/components/Projects.tsx`:

```tsx
import Image from 'next/image';

// In the project card, replace the emoji div with:
<div className="h-48 relative overflow-hidden">
  <Image
    src="/projects/project-name.jpg"
    alt={project.title}
    fill
    className="object-cover group-hover:scale-110 transition-transform duration-300"
  />
</div>
```

## Responsive Breakpoints

The portfolio is responsive at these breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Tailwind prefixes used:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up

## Testing Responsiveness

1. Run the development server: `npm run dev`
2. Open browser DevTools (F12)
3. Toggle device toolbar (Ctrl+Shift+M)
4. Test different screen sizes

## Need Help?

- Check the main README.md for general information
- Review Next.js documentation: https://nextjs.org/docs
- Review Tailwind CSS documentation: https://tailwindcss.com/docs

---

Happy customizing! 🎨
