import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  const features = [
    {
      icon: '🌰',
      title: t('about.feature1'),
      desc: t('about.feature1Desc'),
    },
    {
      icon: '👩‍🍳',
      title: t('about.feature2'),
      desc: t('about.feature2Desc'),
    },
    {
      icon: '📜',
      title: t('about.feature3'),
      desc: t('about.feature3Desc'),
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gold-700 mb-4">
            {t('about.title')}
          </h2>
          <p className="text-lg text-gold-500 font-medium mb-6">
            {t('about.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-300 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="bg-gradient-to-br from-gold-100 to-cream-100 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <span className="text-8xl">🥮</span>
                <p className="text-gold-600 font-medium mt-4 text-lg">Since 1950</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-200 rounded-full opacity-40 -z-10"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-beige-200 rounded-full opacity-40 -z-10"></div>
          </div>

          <div>
            <p className="text-beige-600 text-lg leading-relaxed mb-8">
              {t('about.description')}
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl border border-beige-100">
                  <span className="text-3xl flex-shrink-0">{feature.icon}</span>
                  <div>
                    <h3 className="font-semibold text-gold-700 text-lg">{feature.title}</h3>
                    <p className="text-beige-500 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}