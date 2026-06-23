import { useTranslation } from 'react-i18next';

const reasons = [
  {
    key: 'quality',
    icon: '🏆',
  },
  {
    key: 'authentic',
    icon: '✅',
  },
  {
    key: 'fresh',
    icon: '🆕',
  },
  {
    key: 'customization',
    icon: '🎨',
  },
];

export default function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section id="why-us" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gold-700 mb-4">
            {t('whyUs.title')}
          </h2>
          <p className="text-lg text-gold-500 font-medium mb-6">
            {t('whyUs.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-300 mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.key}
              className="text-center p-6 md:p-8 rounded-2xl bg-cream-50 border border-beige-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-5xl mb-5">{reason.icon}</div>
              <h3 className="text-xl font-bold text-gold-700 mb-3">
                {t(`whyUs.${reason.key}`)}
              </h3>
              <p className="text-beige-500 text-sm leading-relaxed">
                {t(`whyUs.${reason.key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}