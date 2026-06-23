import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream-50 via-beige-50 to-gold-50">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-beige-200 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="mb-8 animate-bounce-slow">
          <span className="text-6xl md:text-8xl">🥮</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gold-700 mb-6 leading-tight">
          {t('hero.title')}
        </h1>

        <p className="text-lg md:text-xl text-beige-600 max-w-2xl mx-auto mb-4 font-medium">
          {t('hero.subtitle')}
        </p>

        <p className="text-base md:text-lg text-beige-500 max-w-3xl mx-auto mb-10">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
          >
            {t('hero.cta')}
          </a>
          <a
            href="#about"
            className="px-8 py-3.5 border-2 border-gold-300 text-gold-700 hover:bg-gold-50 font-semibold rounded-full transition-all text-lg"
          >
            {t('hero.learnMore')}
          </a>
        </div>
      </div>
    </section>
  );
}