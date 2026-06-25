import { useTranslation } from 'react-i18next';

const reasons = [
  {
    key: 'quality',
    icon: '🏆',
  },
  {
    key: 'authentic',
    icon: '🕌',
  },
  {
    key: 'fresh',
    icon: '🥯',
  },
  {
    key: 'customization',
    icon: '🎁',
  },
];

export default function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section id="why-us" className="py-24 bg-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brown-dark mb-4">
            {t('whyUs.title')}
          </h2>
          <p className="text-lg text-gold-600 font-sans font-medium mb-6">
            {t('whyUs.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {reasons.map((reason) => (
            <div
              key={reason.key}
              className="text-center p-10 rounded-3xl bg-white border border-beige hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group"
            >
              <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">{reason.icon}</div>
              <h3 className="text-xl font-serif font-bold text-brown-dark mb-4">
                {t(`whyUs.${reason.key}`)}
              </h3>
              <p className="text-brown-light/70 text-sm font-sans leading-relaxed">
                {t(`whyUs.${reason.key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
