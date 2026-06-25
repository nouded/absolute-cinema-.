import { useTranslation } from 'react-i18next';

const reviews = [
  {
    key: 'review1',
    author: 'review1Author',
    stars: 5,
  },
  {
    key: 'review2',
    author: 'review2Author',
    stars: 5,
  },
  {
    key: 'review3',
    author: 'review3Author',
    stars: 5,
  },
];

export default function Reviews() {
  const { t } = useTranslation();

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-beige/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brown-dark mb-4">
            {t('reviews.title')}
          </h2>
          <p className="text-lg text-gold-600 font-sans font-medium mb-6">
            {t('reviews.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((review) => (
            <div
              key={review.key}
              className="bg-cream/20 rounded-3xl p-10 border border-beige hover:shadow-xl transition-all duration-500 group"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <span key={i} className="text-gold-500 text-xl">★</span>
                ))}
              </div>

              <p className="text-brown-light leading-relaxed mb-8 font-sans italic opacity-90 text-lg">
                &ldquo;{t(`reviews.${review.key}`)}&rdquo;
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-beige">
                <div className="w-12 h-12 rounded-2xl bg-gold-500 flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg">
                  {t(`reviews.${review.author}`).charAt(0)}
                </div>
                <div>
                  <p className="font-serif font-bold text-brown-dark">
                    {t(`reviews.${review.author}`)}
                  </p>
                  <p className="text-xs text-gold-600 font-sans font-bold uppercase tracking-widest">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
