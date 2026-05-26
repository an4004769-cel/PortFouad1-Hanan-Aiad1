# Model Supply Services Center – Port Fouad

## Digital Transformation Portal

A premium government-grade digital services portal for the Model Supply Services Center in Port Fouad, Egypt. This front-end application provides citizens with structured digital guidance for supply services, eliminating paper procedures and improving access to government services.

### 🎯 Project Overview

**مركز نموذج خدمات التموين - بورفؤاد**

This is a modern, responsive web application built with:
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Lightning-fast build tool
- **Lucide React** - Beautiful icon library

### ✨ Key Features

#### 🏠 Home Page
- Professional government portal hero section
- Institutional messaging and branding
- Quick overview of system features
- Clear call-to-action to access services
- Trust indicators and feature highlights

#### 📋 Services Dashboard
- Grid layout of 8 government services
- Beautiful service cards with descriptions
- Icon-based visual hierarchy
- Quick navigation to service details
- Professional card design with glassmorphism

#### 📄 Service Detail Pages
- **Required Documents Section**: Clearly listed with numbered format
- **Government Instructions Box**: Highlighted instructional content
- **Processing Information**: Timeline, address, working hours
- **Confirmation Modal**: Government-style modal system
- **In-Person Requirement**: Clear communication about submission process

#### 🌍 Multilingual Support
- Arabic (العربية) - RTL layout
- English - LTR layout
- Language toggle in header
- Persistent language preference (localStorage)
- Automatic browser language detection

#### 📱 Responsive Design
- Mobile-first approach
- Desktop-optimized layouts
- Touch-friendly interface
- Smooth animations and transitions

### 🎨 Design System

#### Color Palette
- **Primary Blue**: #0B2E4A (Government Deep Blue)
- **Accent Colors**: Green (#16a34a), Orange (#ea580c), Red (#dc2626)
- **Backgrounds**: White with light gray sections
- **Text**: Professional gray tones

#### UI Characteristics
- Glassmorphism panels (subtle, professional)
- Card-based component system
- Strong typography hierarchy
- 8px spacing grid
- Smooth micro-interactions
- Professional outline icons

### 📊 Available Services

1. **Damaged Card Replacement** (استبدال البطاقة التالفة)
2. **Lost Card Replacement** (استبدال البطاقة المفقودة)
3. **Social Separation** (الانفصال الاجتماعي)
4. **Add Spouse / Family Member** (إضافة فرد عائلة جديد)
5. **Death Deduction** (خصم المتوفي)
6. **Travel Deduction** (خصم التنقل)
7. **Card Activation** (تفعيل البطاقة)

Each service includes:
- Comprehensive document requirements
- Government instructions
- Processing timeline
- Center information
- In-person submission guidance

### 🚀 Getting Started

#### Prerequisites
- Node.js 18+ or higher
- npm or yarn package manager

#### Installation

1. Navigate to the project directory:
```bash
cd بروجكت\ تموين
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

#### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

#### Preview Production Build

```bash
npm run preview
```

### 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx       # Navigation header with language toggle
│   ├── Footer.tsx       # Footer with contact and links
│   ├── ServiceCard.tsx  # Service grid card component
│   ├── ConfirmationModal.tsx  # Government-style modal
│   └── index.ts         # Component exports
├── pages/               # Page components
│   ├── HomePage.tsx     # Landing/home page
│   ├── ServicesPage.tsx # Services dashboard
│   ├── ServiceDetailPage.tsx  # Service details
│   └── index.ts         # Page exports
├── data/                # Static data
│   └── services.ts      # Service definitions and content
├── types/               # TypeScript types
│   └── index.ts         # Type definitions
├── App.tsx              # Main app component with routing
├── main.tsx             # React entry point
└── index.css            # Global styles and Tailwind

Configuration Files:
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite build configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── index.html           # HTML entry point
└── README.md            # This file
```

### 🔧 Configuration

#### Tailwind CSS
Custom theme extensions for government styling:
- Custom colors (gov-50 to gov-800)
- Glass-panel utilities
- Government button styles
- Instruction box styles
- Badge and animation utilities

#### TypeScript
Strict type checking enabled for code safety and maintainability.

#### Vite
Optimized development and production builds with hot module replacement (HMR).

### 🌐 Deployment

The application is a static front-end build and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Traditional web servers (Apache, Nginx)
- Government data centers

Simply deploy the contents of the `dist` folder after running `npm run build`.

### ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Responsive touch targets
- Proper heading hierarchy

### 🔒 Security

- No sensitive data storage
- No backend authentication
- Client-side only (no API calls)
- Safe for government environments
- Complies with data protection standards

### 📱 Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

### 📚 Additional Resources

#### Government Portal Design Principles
- Trust-focused design
- Clear institutional branding
- Hierarchy and structure
- Transparency in procedures
- Citizen-centric navigation

#### Arabic Language Support
- Proper RTL (Right-to-Left) layout
- Cairo font family for Arabic text
- Adaptive text direction
- Cultural appropriateness

### 👥 Support and Contact

**Model Supply Services Center – Port Fouad**
- 📞 Phone: +20 (643) 225-500
- 📧 Email: info@modelsupply.gov.eg
- 📍 Address: Port Fouad, Egypt
- ⏰ Hours: Sunday - Thursday, 8:00 AM - 4:00 PM

### 📄 License

This project is developed for government use.

### 🙏 Acknowledgments

Designed as a premium government digital transformation portal following international e-government standards and best practices.

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Built with ❤️ for Better Public Services**
