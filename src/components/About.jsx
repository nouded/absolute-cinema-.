import { useTranslation } from 'react-i18next';
import fosdo9Img from '../assets/images/baklawet-fosdo9.webp';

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
          <h2 className="text-3xl md:text-5xl font-bold text-[#8B4513] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t('about.title')}
          </h2>
          <p className="text-lg text-[#D4AF37] font-medium mb-6">
            {t('about.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img src={fosdo9Img} alt="Baklawa Heritage" className="w-full h-full object-cover aspect-square" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#D4AF37]/20 rounded-full -z-10"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#8B4513]/10 rounded-full -z-10"></div>
          </div>

          <div>
            <p className="text-[#8B4513]/80 text-lg leading-relaxed mb-8">
              {t('about.description')}
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-[#FFFDD0] rounded-xl border border-[#D4AF37]/10">
                  <span className="text-3xl flex-shrink-0">{feature.icon}</span>
                  <div>
                    <h3 className="font-semibold text-[#8B4513] text-lg">{feature.title}</h3>
                    <p className="text-[#8B4513]/60 text-sm">{feature.desc}</p>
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