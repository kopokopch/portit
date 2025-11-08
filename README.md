# Vue 3 + TypeScript + Anna Ryzhenko Portfolio

A modern, responsive portfolio website built with Vue.js 3 and Tailwind CSS, recreated from the original Framer website.

## 🚀 Features

- **Modern Design**: Clean, minimalist interface with smooth transitions and animations
- **Fully Responsive**: Optimized for all screen sizes from mobile to desktop
- **Fast Performance**: Built with Vite for lightning-fast development and optimized production builds
- **TypeScript Support**: Type-safe code with full TypeScript integration
- **Vue Router**: Smooth page transitions with client-side routing
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

## 📋 Pages

- **Home** (`/`): Hero section with introduction and featured work
- **Works** (`/works`): Portfolio projects showcase
- **About** (`/about`): Detailed information about skills, experience, mentoring, and education
- **Contact** (`/contact`): Contact information, social links, and meeting scheduler

## 🛠️ Tech Stack

- **Vue 3**: Progressive JavaScript framework
- **TypeScript**: Typed superset of JavaScript
- **Vite**: Next-generation frontend tooling
- **Vue Router 4**: Official router for Vue.js
- **Tailwind CSS 3**: Utility-first CSS framework
- **PostCSS**: CSS transformations
- **Autoprefixer**: Automatic vendor prefixes

## 📦 Project Setup

### Install Dependencies

```sh
npm install
```

### Development Server

```sh
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```sh
npm run build
```

### Preview Production Build

```sh
npm run preview
```

## 📁 Project Structure

```
portit/
├── src/
│   ├── assets/          # Static assets and global styles
│   │   ├── images/      # Image files
│   │   └── main.css     # Global CSS with Tailwind imports
│   ├── components/      # Reusable Vue components
│   │   ├── layout/      # Layout components (Header, Footer, etc.)
│   │   └── ui/          # UI components
│   ├── views/           # Page components
│   │   ├── Home.vue     # Home page
│   │   ├── Works.vue    # Portfolio works page
│   │   ├── About.vue    # About page
│   │   └── Contact.vue  # Contact page
│   ├── App.vue          # Root component
│   ├── main.ts          # Application entry point
│   └── vite-env.d.ts    # Vite environment types
├── public/              # Public static files
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## 🎨 Key Features Implemented

### Header Component
- Fixed navigation bar with smooth backdrop blur
- Responsive mobile menu
- "Get in touch" CTA button with "Don't be shy" tagline
- Active route highlighting

### Home Page
- Large hero section with name and tagline
- "7+ years" experience badge with gradient styling
- Current position and location information
- Featured works section
- Experience timeline

### Works Page
- Grid layout of portfolio projects
- Hover effects on project cards
- Project categorization (Product Design, UX/UI, Infographics, etc.)

### About Page
- "TOP-NOTCH Skills" section with gradient styling
- Comprehensive work experience timeline
- Tutoring & Mentoring experience
- Education section
- Social media links and CV download

### Contact Page
- Email copy-to-clipboard functionality
- Social media links (Instagram, Telegram, LinkedIn)
- Calendly integration for meeting scheduling
- CV download link
- Responsive layout

## 🎨 Design Features

- Custom gradient text effects
- Smooth hover transitions
- Custom scrollbar styling
- Mobile-first responsive design
- Inter font family
- Professional color palette

## 📝 Content

All content is based on Anna Ryzhenko's professional portfolio:
- 7+ years of product design experience (2017-2024)
- Currently at Revolut
- Based in Madrid, Spain
- Skills in Visual Design, Branding, UI/UX, Design Systems, and more
- Experience at Revolut, Boksi, Freska, FYVE, Local Kitchen, and more
- Mentoring experience at ADPList and HSE ART AND DESIGN SCHOOL

## 🔗 External Links

- **Email**: hello@annaryzhenko.com
- **Calendly**: Book a meeting
- **Instagram**: @darknesswithinher
- **Telegram**: @darknesswithinher
- **LinkedIn**: /in/aaryzhenko
- **CV**: Available for download

## 📄 License

This project is a portfolio website recreation. All rights to the original content belong to Anna Ryzhenko.

## 🤝 Contributing

This is a personal portfolio project. For any suggestions or improvements, feel free to open an issue.
