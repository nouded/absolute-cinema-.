import { useTranslation } from 'react-i18next';

const galleryItems = [
  { emoji: '🥮', label: 'Assorted Baklawa' },
  { emoji: '⭐', label: 'Fosdo9' },
  { emoji: '🍯', label: 'Honey Drizzle' },
  { emoji: '🌰', label: 'Nut Selection' },
  { emoji: '🎁', label: 'Gift Boxes' },
  { emoji: '💍', label: 'Wedding Trays' },
];

export default function Gallery() {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-20 md:py-28 bg-gold-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gold-700 mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-lg text-gold-500 font-medium mb-6">
            {t('gallery.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-300 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-beige-100"
            >
              <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-cream-50 to-beige-50">
                <span className="text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gold-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold text-sm">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}