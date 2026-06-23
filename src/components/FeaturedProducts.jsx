import { useTranslation } from 'react-i18next';

const products = [
  {
    key: 'fosdo9',
    emoji: '⭐',
    price: '40',
    bgClass: 'from-gold-100 via-cream-100 to-gold-50',
  },
  {
    key: 'assorted',
    emoji: '🥮',
    price: '30',
    bgClass: 'from-beige-100 via-cream-50 to-beige-50',
  },
  {
    key: 'wedding',
    emoji: '💍',
    price: '35',
    bgClass: 'from-gold-50 via-cream-100 to-beige-50',
  },
  {
    key: 'gift',
    emoji: '🎁',
    price: '28',
    bgClass: 'from-cream-50 via-gold-50 to-beige-100',
  },
];

export default function FeaturedProducts() {
  const { t } = useTranslation();

  return (
    <section id="products" className="py-20 md:py-28 bg-gradient-to-b from-white to-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gold-700 mb-4">
            {t('products.title')}
          </h2>
          <p className="text-lg text-gold-500 font-medium mb-6">
            {t('products.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-300 mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <div
              key={product.key}
              className={`group bg-gradient-to-br ${product.bgClass} rounded-2xl p-6 md:p-8 border border-beige-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center`}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {product.emoji}
              </div>

              <h3 className="text-xl font-bold text-gold-700 mb-3">
                {t(`products.${product.key}`)}
              </h3>

              <p className="text-beige-500 text-sm mb-4 leading-relaxed">
                {t(`products.${product.key}Desc`)}
              </p>

              <div className="border-t border-beige-200 pt-4 mt-auto">
                <p className="text-xs text-beige-400 uppercase tracking-wider mb-1">
                  {t('products.startingAt')}
                </p>
                <p className="text-2xl font-bold text-gold-500">
                  {product.price} <span className="text-sm font-normal">{t('products.perKg')}</span>
                </p>
              </div>

              <a
                href="#contact"
                className="mt-4 inline-block w-full px-4 py-2.5 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-full transition-all"
              >
                {t('hero.cta')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}