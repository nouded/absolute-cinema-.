import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import logoImg from '../assets/images/logo-concept.webp';

const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇹🇳' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const { lang, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'about', href: '#about' },
    { key: 'products', href: '#products' },
    { key: 'gallery', href: '#gallery' },
    { key: 'whyUs', href: '#why-us' },
    { key: 'reviews', href: '#reviews' },
    { key: 'contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo with actual image */}
          <a href="#home" className="flex items-center gap-2">
            <img src={logoImg} alt="Baklawa Heritage" className="w-9 h-9 rounded-full object-cover" />
            <span className="font-bold text-xl text-[#8B4513]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Baklawa <span className="text-[#D4AF37]">Heritage</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-[#8B4513]/80 hover:text-[#D4AF37] transition-colors font-medium text-sm"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1 px-3 py-1.5 border border-[#D4AF37]/30 rounded-full text-sm text-[#8B4513] hover:bg-[#D4AF37]/10 transition-colors"
            >
              {languages.find((l) => l.code === lang)?.flag} {languages.find((l) => l.code === lang)?.code.toUpperCase()}
            </button>
            {showLangMenu && (
              <div className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-lg border border-[#D4AF37]/10 py-2 min-w-[140px]">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      changeLanguage(l.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-[#FFFDD0] transition-colors flex items-center gap-2 ${
                      lang === l.code ? 'text-[#D4AF37] font-semibold' : 'text-[#8B4513]/70'
                    }`}
                  >
                    {l.flag} {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#8B4513] hover:text-[#D4AF37]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-[#D4AF37]/10">
            <div className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-2 text-[#8B4513]/80 hover:text-[#D4AF37] hover:bg-[#FFFDD0] rounded-lg transition-colors text-sm"
                >
                  {t(`nav.${item.key}`)}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}