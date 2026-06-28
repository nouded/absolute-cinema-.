import { useTranslation } from 'react-i18next';
import heroWebp from '../assets/images/hero-baklawa.webp';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Full-screen hero background with dark overlay */}
      <div className="absolute inset-0">
        <img
          src={heroWebp}
          alt="Baklawa Heritage"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/35"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg"
            style={{ fontFamily: "'Playfair Display', serif" }}>
          {t('hero.title')}
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-4 font-light">
          {t('hero.subtitle')}
        </p>

        <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto mb-10">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#b8972e] text-white font-semibold rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
          >
            {t('hero.cta')}
          </a>
          <a
            href="#about"
            className="px-8 py-3.5 border-2 border-white/60 text-white hover:bg-white/10 font-semibold rounded-full transition-all text-lg"
          >
            {t('hero.learnMore')}
          </a>
        </div>
      </div>
    </section>
  );
}