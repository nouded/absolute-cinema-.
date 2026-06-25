import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-cream text-brown-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brown-dark">
                {t('about.title')}
              </h2>
              <h3 className="text-xl md:text-2xl font-sans font-semibold text-gold-600 italic">
                {t('about.subtitle')}
              </h3>
              <div className="w-20 h-1.5 bg-gold-500 rounded-full"></div>
            </div>
            
            <p className="text-lg md:text-xl leading-relaxed font-sans opacity-90">
              {t('about.description')}
            </p>

            <div className="grid sm:grid-cols-2 gap-8 pt-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-gold-600 shrink-0">
                  <span className="text-2xl">🍯</span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brown-dark text-lg">{t('about.feature1')}</h4>
                  <p className="text-sm font-sans opacity-80">{t('about.feature1Desc')}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-gold-600 shrink-0">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brown-dark text-lg">{t('about.feature2')}</h4>
                  <p className="text-sm font-sans opacity-80">{t('about.feature2Desc')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Image area */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform lg:rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="aspect-[4/5] bg-gradient-to-br from-gold-100 to-beige flex items-center justify-center text-8xl md:text-9xl">
                🥮
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-brown-dark/80 to-transparent text-white">
                <p className="font-serif italic text-xl">Since 1985</p>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-gold-200/30 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-beige/50 rounded-full blur-2xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
