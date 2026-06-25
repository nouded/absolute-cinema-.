import { useTranslation } from 'react-i18next';
import heroImg from '../assets/hero-baklawa.png';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Baklawa Heritage" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-4xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
          {t('hero.title')}
        </h1>

        <p className="text-xl md:text-2xl text-gold-100 max-w-2xl mx-auto mb-4 font-sans font-medium drop-shadow-md">
          {t('hero.subtitle')}
        </p>

        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 font-sans drop-shadow-sm">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#contact"
            className="px-10 py-4 bg-gold-500 hover:bg-gold-600 text-white font-sans font-bold rounded-full transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg"
          >
            {t('hero.cta')}
          </a>
          <a
            href="#about"
            className="px-10 py-4 border-2 border-gold-500 text-gold-500 hover:bg-gold-500/10 font-sans font-bold rounded-full transition-all text-lg backdrop-blur-sm"
          >
            {t('hero.learnMore')}
          </a>
        </div>
      </div>
    </section>
  );
}
