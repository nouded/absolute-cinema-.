import { useTranslation } from 'react-i18next';
import fosdo9Img from '../assets/images/baklawet-fosdo9.webp';
import boufriwaImg from '../assets/images/baklawet-boufriwa.webp';
import a7rafImg from '../assets/images/baklawet-a7raf.webp';

const products = [
  {
    id: 'fosdo9',
    nameKey: 'products.fosdo9',
    descKey: 'products.fosdo9Desc',
    image: fosdo9Img,
    price: '40',
    alt: 'Baklawet Fosdo9 — Premium Pistachio Baklawa',
  },
  {
    id: 'boufriwa',
    nameKey: 'products.boufriwa',
    descKey: 'products.boufriwaDesc',
    image: boufriwaImg,
    price: '32',
    alt: 'Baklawet Boufriwa — Rich Hazelnut Baklawa',
  },
  {
    id: 'a7raf',
    nameKey: 'products.a7raf',
    descKey: 'products.a7rafDesc',
    image: a7rafImg,
    price: '24',
    alt: 'Baklawet A7raf — Traditional Almond Baklawa',
  },
];

export default function FeaturedProducts() {
  const { t } = useTranslation();

  return (
    <section id="products" className="py-20 md:py-28 bg-gradient-to-b from-white to-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#8B4513] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t('products.title')}
          </h2>
          <p className="text-lg text-[#D4AF37] font-medium mb-6">
            {t('products.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/10 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Product Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#8B4513] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {t(product.nameKey)}
                </h3>

                <p className="text-[#8B4513]/70 text-sm mb-4 leading-relaxed min-h-[48px]">
                  {t(product.descKey)}
                </p>

                <div className="border-t border-[#D4AF37]/20 pt-4">
                  <p className="text-xs text-[#D4AF37] uppercase tracking-wider mb-1">
                    {t('products.startingAt')}
                  </p>
                  <p className="text-2xl font-bold text-[#D4AF37]">
                    {product.price} <span className="text-sm font-normal text-[#8B4513]/60">{t('products.perKg')}</span>
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-4 inline-block w-full px-4 py-2.5 bg-[#D4AF37] hover:bg-[#b8972e] text-white text-sm font-semibold rounded-full transition-all"
                >
                  {t('hero.cta')}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}