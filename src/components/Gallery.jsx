import { useTranslation } from 'react-i18next';
import fosdo9Img from '../assets/baklawet-fosdo9.png';
import boufriwaImg from '../assets/baklawet-boufriwa.png';
import a7rafImg from '../assets/baklawet-a7raf.png';
import heroImg from '../assets/hero-baklawa.png';

const galleryItems = [
  { img: fosdo9Img, label: 'Baklawet Fosdo9' },
  { img: boufriwaImg, label: 'Baklawet Boufriwa' },
  { img: a7rafImg, label: 'Baklawet A7raf' },
  { img: heroImg, label: 'Traditional Presentation' },
  { img: fosdo9Img, label: 'Premium Selection' },
  { img: a7rafImg, label: 'Handcrafted Detail' },
];

export default function Gallery() {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-24 bg-beige/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brown-dark mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-lg text-gold-600 font-sans font-medium mb-6">
            {t('gallery.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-beige aspect-square"
            >
              <img 
                src={item.img} 
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-white font-sans font-bold text-lg tracking-wide">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
