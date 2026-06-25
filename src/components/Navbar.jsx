import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';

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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-beige" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">🥮</span>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl leading-none text-brown-dark">
                Baklawa <span className="text-gold-500">Heritage</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-brown-light/60 font-sans font-bold">Tradition since 1985</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-brown-light hover:text-gold-600 transition-colors font-sans font-bold text-sm tracking-wide"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-2 px-4 py-2 border border-beige rounded-full text-sm font-sans font-bold text-brown-light hover:bg-beige/30 transition-all"
              >
                <span className="text-lg">{languages.find((l) => l.code === lang)?.flag}</span>
                <span>{languages.find((l) => l.code === lang)?.code.toUpperCase()}</span>
              </button>
              {showLangMenu && (
                <div className="absolute top-full mt-3 right-0 bg-white rounded-2xl shadow-2xl border border-beige py-3 min-w-[160px] animate-in fade-in slide-in-from-top-2">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        changeLanguage(l.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left px-5 py-2.5 text-sm hover:bg-beige/20 transition-colors flex items-center gap-3 font-sans ${
                        lang === l.code ? 'text-gold-600 font-bold' : 'text-brown-light'
                      }`}
                    >
                      <span className="text-xl">{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-brown-dark hover:text-gold-500"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-6 border-t border-beige animate-in slide-in-from-top-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-brown-light hover:text-gold-600 hover:bg-beige/20 rounded-xl transition-all font-sans font-bold text-lg"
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
