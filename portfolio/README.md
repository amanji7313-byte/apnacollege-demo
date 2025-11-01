# Modern Portfolio Website

A beautiful, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✨ Modern, clean design with gradient accents
- 📱 Fully responsive across all devices
- 🎨 Smooth animations and transitions
- 🌙 Dark mode support
- 🧭 Smooth scrolling navigation
- 📧 Contact form with validation
- 🎯 SEO optimized

## Sections

1. **Hero** - Eye-catching landing section with call-to-action buttons
2. **About** - Personal introduction and experience highlights
3. **Skills** - Organized display of technical skills by category
4. **Projects** - Showcase of featured projects with descriptions
5. **Contact** - Contact form and information
6. **Footer** - Social links and quick navigation

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Personal Information

Update the following files with your information:

1. **app/components/Hero.tsx** - Your name and title
2. **app/components/About.tsx** - Your bio and experience
3. **app/components/Skills.tsx** - Your technical skills
4. **app/components/Projects.tsx** - Your projects
5. **app/components/Contact.tsx** - Your contact information
6. **app/components/Footer.tsx** - Your social media links
7. **app/layout.tsx** - Page metadata (title, description)

### Styling

The project uses Tailwind CSS for styling. You can customize:

- **Colors**: Modify gradient colors in component files
- **Fonts**: Update fonts in `app/layout.tsx`
- **Animations**: Add custom animations in `app/globals.css`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

The built application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## Project Structure

```
portfolio/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx    # Responsive navigation bar
│   │   ├── Hero.tsx          # Landing section
│   │   ├── About.tsx         # About section
│   │   ├── Skills.tsx        # Skills section
│   │   ├── Projects.tsx      # Projects showcase
│   │   ├── Contact.tsx       # Contact form
│   │   └── Footer.tsx        # Footer section
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── public/                   # Static assets
├── package.json              # Dependencies
└── tsconfig.json            # TypeScript config
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Tailwind CSS
