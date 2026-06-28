import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import heroV1 from '../assets/images/hero-baklawa-v1.webp';
import heroV2 from '../assets/images/hero-baklawa-v2.webp';
import hthumb from '../assets/images/hero-baklawa-thumb.webp';
import fosdo9V1 from '../assets/images/baklawet-fosdo9-v1.webp';
import fosdo9V2 from '../assets/images/baklawet-fosdo9-v2.webp';
import fosdo9 from '../assets/images/baklawet-fosdo9.webp';
import fthumb from '../assets/images/baklawet-fosdo9-thumb.webp';
import boufriwaV1 from '../assets/images/baklawet-boufriwa-v1.webp';
import boufriwaV2 from '../assets/images/baklawet-boufriwa-v2.webp';
import boufriwa from '../assets/images/baklawet-boufriwa.webp';
import bthumb from '../assets/images/baklawet-boufriwa-thumb.webp';
import a7rafV1 from '../assets/images/baklawet-a7raf-v1.webp';
import a7rafV2 from '../assets/images/baklawet-a7raf-v2.webp';
import a7raf from '../assets/images/baklawet-a7raf.webp';
import athumb from '../assets/images/baklawet-a7raf-thumb.webp';

const galleryItems = [
  { full: heroV1, thumb: hthumb, label: 'Assortment Platter' },
  { full: fosdo9, thumb: fthumb, label: 'Premium Pistachio — Fosdo9' },
  { full: boufriwaV1, thumb: bthumb, label: 'Hazelnut Rolls — Boufriwa' },
  { full: a7rafV1, thumb: athumb, label: 'Traditional Almond — A7raf' },
  { full: heroV2, thumb: hthumb, label: 'Golden Baklawa Display' },
  { full: fosdo9V1, thumb: fthumb, label: 'Pistachio Close-up' },
  { full: boufriwaV2, thumb: bthumb, label: 'Hazelnut Detail' },
  { full: a7rafV2, thumb: athumb, label: 'Almond Pieces' },
  { full: fosdo9V2, thumb: fthumb, label: 'Fosdo9 Layers' },
];

function LazyImage({ full, thumb, label }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const img = imgRef.current;
          if (img) {
            img.src = full;
            img.onload = () => setLoaded(true);
          }
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );

    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, [full]);

  return (
    <div className="group relative bg-[#FFFDD0] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#D4AF37]/10">
      <div className="aspect-square overflow-hidden">
        <img
          ref={imgRef}
          src={thumb}
          data-full={full}
          alt={label}
          className={`w-full h-full object-cover transition-all duration-500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-60 scale-95'
          } group-hover:scale-105`}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white font-semibold text-sm">{label}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#FFFDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#8B4513] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t('gallery.title')}
          </h2>
          <p className="text-lg text-[#D4AF37] font-medium mb-6">
            {t('gallery.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <LazyImage key={index} full={item.full} thumb={item.thumb} label={item.label} />
          ))}
        </div>
      </div>
    </section>
  );
}