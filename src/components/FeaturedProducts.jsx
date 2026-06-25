import { useTranslation } from 'react-i18next';
import fosdo9Img from '../assets/baklawet-fosdo9.png';
import boufriwaImg from '../assets/baklawet-boufriwa.png';
import a7rafImg from '../assets/baklawet-a7raf.png';

const products = [
  {
    key: 'fosdo9',
    image: fosdo9Img,
    price: '45',
  },
  {
    key: 'boufriwa',
    image: boufriwaImg,
    price: '38',
  },
  {
    key: 'a7raf',
    image: a7rafImg,
    price: '32',
  },
  {
    key: 'wedding',
    image: fosdo9Img, // Fallback to fosdo9 for wedding tray visual
    price: '35',
  },
];

export default function FeaturedProducts() {
  const { t } = useTranslation();

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brown-dark mb-4">
            {t('products.title')}
          </h2>
          <p className="text-lg text-gold-600 font-sans font-medium mb-6">
            {t('products.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.key}
              className="group bg-white rounded-3xl overflow-hidden border border-beige hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={t(`products.${product.key}`)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
              </div>

              <div className="p-6 text-center space-y-4">
                <h3 className="text-xl font-serif font-bold text-brown-dark">
                  {t(`products.${product.key}`)}
                </h3>

                <p className="text-brown-light/80 text-sm font-sans leading-relaxed min-h-[40px]">
                  {t(`products.${product.key}Desc`)}
                </p>

                <div className="pt-4 border-t border-beige">
                  <p className="text-xs text-brown-light opacity-60 uppercase tracking-widest mb-1">
                    {t('products.startingAt')}
                  </p>
                  <p className="text-2xl font-sans font-bold text-gold-600">
                    {product.price} <span className="text-sm font-normal">{t('products.perKg')}</span>
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-block w-full py-3 bg-brown-light hover:bg-brown-dark text-white font-sans font-bold rounded-xl transition-all shadow-md"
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
