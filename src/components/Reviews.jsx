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
    <section id="reviews" className="py-20 md:py-28 bg-gradient-to-br from-cream-50 via-beige-50 to-gold-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gold-700 mb-4">
            {t('reviews.title')}
          </h2>
          <p className="text-lg text-gold-500 font-medium mb-6">
            {t('reviews.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-300 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review) => (
            <div
              key={review.key}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-beige-100 hover:shadow-lg transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <span key={i} className="text-gold-400 text-lg">⭐</span>
                ))}
              </div>

              <p className="text-beige-600 leading-relaxed mb-6 italic">
                &ldquo;{t(`reviews.${review.key}`)}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-beige-100">
                <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 font-bold text-sm">
                  {t(`reviews.${review.author}`).charAt(0)}
                </div>
                <p className="font-semibold text-gold-700 text-sm">
                  {t(`reviews.${review.author}`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}