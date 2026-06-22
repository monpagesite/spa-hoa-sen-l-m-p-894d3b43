# Spa Hoa Sen Làm Đẹp

A luxury spa marketing website built with modern web technologies. This site showcases premium spa services with an elegant, warm aesthetic designed to attract and convert customers in Ho Chi Minh City.

## 🌸 About

Spa Hoa Sen Làm Đẹp is a premium spa offering professional beauty and wellness services using 100% natural products, certified technicians, and private treatment rooms in a serene, temple-like atmosphere in the heart of the city.

## ✨ Features

- **Elegant Design**: Warm rose gold color palette with sophisticated serif typography
- **Full-Featured Sections**: Hero, About, Services, Process, Testimonials, Contact
- **Smooth Animations**: Scroll-triggered reveal animations with stagger effects
- **Infinite Testimonial Marquee**: Dual-row scrolling customer reviews
- **Responsive Design**: Mobile-first approach with perfect tablet and desktop layouts
- **Contact Form**: Integrated contact form with service selection
- **Google Maps Integration**: Embedded location map
- **Performance Optimized**: Fast loading with Vite and optimized assets

## 🚀 Tech Stack

- **Framework**: Vite + React 18
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom design system
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond, Lora, Montserrat (Google Fonts)
- **Build Tool**: Vite

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🎨 Design System

### Color Palette
- **Primary**: #C89B7B (Warm rose gold)
- **Secondary**: #8B7355 (Deep bronze)
- **Accent**: #D4A574 (Bright gold)
- **Background**: #FAF7F2 (Warm cream)
- **Surface**: #F0EBE3 (Darker cream)
- **Text**: #2C2416 (Deep warm brown)
- **Success**: #7C9473 (Soft sage green)

### Typography
- **Headings**: Cormorant Garamond (serif, 600/700)
- **Body**: Lora (serif, 400/500)
- **UI Elements**: Montserrat (sans-serif, 500/600)

### Spacing
- Section padding: py-20 to py-32
- Container: max-w-7xl with responsive px
- Border radius: 16px (images), 24px (cards), full (buttons)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── ServicesSection.tsx
│   ├── ProcessSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── index.ts
├── lib/
│   └── siteContent.ts  # All site copy and data
├── i18n/               # Internationalization setup
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🎯 Key Sections

1. **Hero**: Asymmetric split layout with headline, CTA buttons, and floating testimonial
2. **About**: Trust-building section with 3 pillars (Experience, Natural Products, Quality)
3. **Services**: 5 service cards with hover effects and pricing
4. **Process**: 3-step journey visualization
5. **Testimonials**: Dual-row infinite marquee of customer reviews
6. **Contact**: Form with contact details and embedded Google Maps
7. **Footer**: Comprehensive links, social media, and copyright

## 🌐 Deployment

This site is optimized for deployment on:
- Vercel (recommended)
- Netlify
- Any static hosting service

Simply run `npm run build` and deploy the `dist/` folder.

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts` for easy updates. Modify this file to change:
- Copy/text content
- Service offerings
- Testimonials
- Contact information
- Navigation items

## 🔧 Customization

### Colors
Update colors in:
- `src/index.css` (CSS variables)
- `tailwind.config.js` (Tailwind theme)

### Typography
Change fonts in:
- `src/index.css` (Google Fonts import)
- `tailwind.config.js` (font family config)

### Content
All content lives in:
- `src/lib/siteContent.ts` (centralized content)

## 📄 License

© 2024 Spa Hoa Sen Làm Đẹp. All rights reserved.

---

**Built with care for the wellness industry** 🌸
