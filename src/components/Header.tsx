import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import logoImage from '../assets/logo.jpeg';

interface HeaderProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isArabic = language === 'ar';

  const handleLanguageToggle = () => {
    onLanguageChange(isArabic ? 'en' : 'ar');
  };

  return (
    <header
      className={`fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gov-100 shadow-soft z-50 ${
        isArabic ? 'rtl' : 'ltr'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition">
            <img
              src={logoImage}
              alt={isArabic ? 'شعار التموين' : 'Supply logo'}
              className="w-12 h-12 rounded-full object-cover border border-gov-100 shadow-soft bg-white"
            />
            <div className="hidden sm:block">
              <div className={`font-bold text-gov-500 text-sm ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                {isArabic ? 'مركز نموذج التموين' : 'Supply Center'}
              </div>
              <div className="text-xs text-gray-600">{isArabic ? 'بورفؤاد' : 'Port Fouad'}</div>
            </div>
          </Link>

          <nav className={`hidden md:flex gap-8 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            <Link to="/" className="text-gov-600 hover:text-gov-500 font-medium transition text-sm">
              {isArabic ? 'الرئيسية' : 'Home'}
            </Link>
            <Link to="/services" className="text-gov-600 hover:text-gov-500 font-medium transition text-sm">
              {isArabic ? 'الخدمات' : 'Services'}
            </Link>
            <a href="#about" className="text-gov-600 hover:text-gov-500 font-medium transition text-sm">
              {isArabic ? 'عن النظام' : 'About'}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLanguageToggle}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gov-50 hover:bg-gov-100 text-gov-600 transition text-sm font-medium"
            >
              <Globe size={18} />
              <span className="hidden sm:inline">{isArabic ? 'EN' : 'AR'}</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gov-50 rounded-lg transition text-gov-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className={`md:hidden pb-4 space-y-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            <Link
              to="/"
              className="block px-4 py-2 text-gov-600 hover:bg-gov-50 rounded-lg transition"
              onClick={() => setIsMenuOpen(false)}
            >
              {isArabic ? 'الرئيسية' : 'Home'}
            </Link>
            <Link
              to="/services"
              className="block px-4 py-2 text-gov-600 hover:bg-gov-50 rounded-lg transition"
              onClick={() => setIsMenuOpen(false)}
            >
              {isArabic ? 'الخدمات' : 'Services'}
            </Link>
            <a
              href="#about"
              className="block px-4 py-2 text-gov-600 hover:bg-gov-50 rounded-lg transition"
              onClick={() => setIsMenuOpen(false)}
            >
              {isArabic ? 'عن النظام' : 'About'}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
