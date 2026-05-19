# CodeLearn - Coding Learning Platform Landing Page

A modern, professional, and fully responsive landing page for a coding learning platform built with Next.js, React, Tailwind CSS, Framer Motion, and React Icons.

## 🎯 Features

- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Dark Theme UI**: Modern dark theme with blue and purple gradients
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **Glassmorphism**: Modern glass effect UI components
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessibility**: Semantic HTML and accessible components

## 📋 Sections Included

1. **Navbar** - Sticky navigation with logo, links, and authentication buttons
2. **Hero Section** - Eye-catching hero with gradient text and animated graphics
3. **Features** - 6 platform feature cards with icons
4. **Popular Courses** - Course cards with ratings, duration, and pricing
5. **Why Choose Us** - 4 reasons to choose the platform
6. **Testimonials** - Student reviews with ratings
7. **Newsletter** - Email subscription section
8. **Footer** - Complete footer with links, social media, and copyright

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Language**: TypeScript
- **Package Manager**: npm

## 📦 Project Structure

```
landing-learning-page/
├── app/
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── favicon.ico
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Hero.tsx            # Hero section
│   ├── Features.tsx        # Features section
│   ├── Courses.tsx         # Popular courses section
│   ├── WhyChooseUs.tsx     # Why choose us section
│   ├── Testimonials.tsx    # Testimonials section
│   ├── Newsletter.tsx      # Newsletter signup
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── next.config.js          # Next.js configuration
├── .eslintrc.json          # ESLint configuration
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone or Extract the Project**
   ```bash
   cd "landing learning page"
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
   - Navigate to `http://localhost:3000`
   - The page will auto-refresh on code changes

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize colors:
```typescript
colors: {
  primary: '#3B82F6',      // Blue
  secondary: '#8B5CF6',    // Purple
  dark: '#0F172A',
  darkCard: '#1E293B',
}
```

### Fonts
Modify `app/globals.css` to use different fonts or add custom Google Fonts.

### Content
- Update text in each component
- Replace emojis with actual images in course cards
- Add real social media links in Footer

### Animations
Customize animation properties in components using Framer Motion's `motion` API.

## 🔧 Configuration

### Tailwind CSS
Edit `tailwind.config.ts` for theme customization:
- Colors
- Animations
- Breakpoints
- Spacing

### Next.js
Edit `next.config.js` for Next.js settings:
- Image optimization
- Redirects
- Rewrites

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📈 Performance Optimizations

- Code splitting with Next.js
- Image optimization
- CSS minification via Tailwind
- Lazy component loading with dynamic imports (if needed)
- Smooth scroll behavior

## 🎯 Future Enhancements

- Add blog section
- Integrate with backend API
- Add filtering/search for courses
- Student dashboard
- Payment integration
- Email notification system

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this template for your projects.

## 📞 Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

**Happy Learning! 🚀**

Made with ❤️ for developers and learners.
