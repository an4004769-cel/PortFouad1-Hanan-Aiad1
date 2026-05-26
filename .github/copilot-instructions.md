<!-- Government Portal Customization Instructions -->

# Model Supply Services Center – Port Fouad

## Project Overview
This is a premium government-grade digital transformation portal for the Model Supply Services Center in Port Fouad, Egypt. It provides citizens with structured digital guidance for 8 government services related to ration card management.

## Technology Stack
- **React 18** - UI library with JSX
- **TypeScript** - Type-safe development
- **React Router v6** - Client-side navigation
- **Tailwind CSS** - Utility-first styling
- **Vite** - Modern build tool
- **Lucide React** - Professional icons

## Key Features Implemented

### ✅ Complete Pages
1. **Home Page** - Hero section, system features, trust indicators, CTA
2. **Services Dashboard** - Grid of 8 service cards with icons
3. **Service Detail Pages** - Requirements, instructions, modal confirmation

### ✅ Multilingual Support
- Arabic (RTL) and English (LTR) layouts
- Language toggle in header
- Browser language detection
- Persistent language preference

### ✅ Government Features
- Professional glassmorphism UI
- Government-style instruction boxes
- Confirmation modal system
- Contact and hours information
- Processing timeline display

### ✅ 8 Services
1. Damaged Card Replacement
2. Lost Card Replacement
3. Social Separation
4. Add Spouse / Family Member
5. Death Deduction
6. Travel Deduction
7. Card Activation

## File Structure
```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation & language toggle
│   ├── Footer.tsx      # Contact & links
│   ├── ServiceCard.tsx # Service grid cards
│   └── ConfirmationModal.tsx # Government modal
├── pages/              # Route pages
│   ├── HomePage.tsx
│   ├── ServicesPage.tsx
│   └── ServiceDetailPage.tsx
├── data/               # Static content
│   └── services.ts     # Service definitions
├── types/
│   └── index.ts        # TypeScript interfaces
└── App.tsx             # Main component with routing
```

## Development Instructions

### Installation
```bash
cd "c:\Users\TRUST\Desktop\بروجكت تموين"
npm install
```

### Development Server
```bash
npm run dev
```
Runs on `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Design System

### Colors
- **Primary**: Deep Government Blue (#0B2E4A)
- **Success**: Green (#16a34a)
- **Warning**: Orange (#ea580c)
- **Error**: Red (#dc2626)

### Typography
- **Arabic**: Cairo font family
- **English**: Inter font family
- Strong hierarchy (H1 -> Body text)

### Components
- Glassmorphism panels with backdrop blur
- Card-based layouts with shadows
- Smooth transitions and animations
- Professional outline icons

## Customization Guidelines

### Adding New Services
Edit `src/data/services.ts`:
```typescript
{
  id: 'unique-id',
  nameAr: 'اسم الخدمة',
  nameEn: 'Service Name',
  descriptionAr: 'وصف الخدمة',
  descriptionEn: 'Service Description',
  icon: 'IconName',
  documents: [
    { ar: 'مستند 1', en: 'Document 1' }
  ],
  requiresInPerson: true
}
```

### Modifying Colors
Update `tailwind.config.js` color palette in `theme.extend.colors.gov`

### Changing Fonts
Update imports in `index.html` and `tailwind.config.js`

### Adding Routes
Edit `src/App.tsx` Routes section

## Deployment

The application is a static build and can be deployed to:
- **Vercel**: `npm run build` then push to Git
- **Netlify**: Connect GitHub repo, auto-builds
- **GitHub Pages**: `npm run build` then push `dist/` folder
- **Traditional Server**: Upload `dist/` folder contents

## Browser Support
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance
- Fast initial load with Vite
- Code splitting for routes
- Optimized images
- CSS purging with Tailwind

## Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Responsive touch targets

## Known Features & Limitations
- ✅ Front-end only (no backend required)
- ✅ No user authentication
- ✅ No database
- ✅ Pure informational system
- ✅ Responsive mobile-first design
- ✅ RTL/LTR support

## Support & Contact
**Model Supply Services Center – Port Fouad**
- 📞 +20 (643) 225-500
- 📧 info@modelsupply.gov.eg
- 📍 Port Fouad, Egypt
- ⏰ Sunday - Thursday, 8:00 AM - 4:00 PM

## Version
**1.0.0** - May 2026

---

Built with ❤️ for Better Public Services
