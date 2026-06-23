import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send an email or store in a DB
    alert(t('contact.success'));
  };

  return (
    <section id="contact" className="py-20 bg-beige-50" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gold-800 mb-4">{t('contact.title')}</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-lg text-beige-700 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gold-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-beige-700 mb-2">
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-beige-200 focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-beige-700 mb-2">
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-beige-200 focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-beige-700 mb-2">
                  {t('contact.message')}
                </label>
                <textarea
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-beige-200 focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gold-600 hover:bg-gold-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md"
              >
                {t('contact.submit')}
              </button>
            </form>
          </div>

          {/* Contact Info & CTA */}
          <div className="flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold-100 rounded-lg text-gold-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gold-800">Address</h4>
                  <p className="text-beige-600">{t('contact.address')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold-100 rounded-lg text-gold-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gold-800">Email</h4>
                  <p className="text-beige-600">{t('contact.email')}</p>
                </div>
              </div>
            </div>

            <div className="bg-gold-500 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">{t('contact.whatsapp')}</h3>
                <p className="mb-6 opacity-90">Quick and easy ordering via WhatsApp. Contact us directly for bulk orders and custom trays.</p>
                <a
                  href="https://wa.me/21600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-gold-600 font-bold py-3 px-8 rounded-full hover:bg-beige-50 transition-colors shadow-md"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
              <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
