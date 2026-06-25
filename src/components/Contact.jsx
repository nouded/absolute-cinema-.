import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const whatsappNumber = t('contact.whatsappNumber');
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t('contact.success'));
  };

  return (
    <section id="contact" className="py-24 bg-beige text-brown-light" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brown-dark mb-4">{t('contact.title')}</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg font-sans max-w-2xl mx-auto opacity-90">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-gold-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-sans font-bold text-brown-dark mb-2">
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-4 rounded-xl border border-beige focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all font-sans"
                />
              </div>
              <div>
                <label className="block text-sm font-sans font-bold text-brown-dark mb-2">
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-4 rounded-xl border border-beige focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all font-sans"
                />
              </div>
              <div>
                <label className="block text-sm font-sans font-bold text-brown-dark mb-2">
                  {t('contact.message')}
                </label>
                <textarea
                  rows="4"
                  required
                  className="w-full px-4 py-4 rounded-xl border border-beige focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all font-sans"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-white font-sans font-bold py-4 px-6 rounded-xl transition-all shadow-lg transform hover:-translate-y-0.5"
              >
                {t('contact.submit')}
              </button>
            </form>
          </div>

          {/* Contact Info & CTA */}
          <div className="flex flex-col justify-between space-y-10">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-white rounded-2xl text-gold-600 shadow-md">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brown-dark text-xl mb-1">Address</h4>
                  <p className="text-brown-light opacity-80 font-sans">{t('contact.address')}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-white rounded-2xl text-gold-600 shadow-md">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brown-dark text-xl mb-1">Email</h4>
                  <p className="text-brown-light opacity-80 font-sans">{t('contact.email')}</p>
                </div>
              </div>
            </div>

            <div className="bg-brown-dark rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">{t('contact.whatsapp')}</h3>
                <p className="mb-8 opacity-80 font-sans leading-relaxed">
                  Quick and easy ordering via WhatsApp. Contact us directly for bulk orders and custom trays.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-gold-500 text-white font-sans font-bold py-4 px-10 rounded-full hover:bg-gold-600 transition-all shadow-lg transform hover:-translate-y-1"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  {whatsappNumber}
                </a>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
              <div className="absolute top-10 right-10 w-32 h-32 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
