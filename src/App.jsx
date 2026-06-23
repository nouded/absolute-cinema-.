import { useTranslation } from 'react-i18next';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProducts from './components/FeaturedProducts';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  const { i18n } = useTranslation();
  
  return (
    <div className={`min-h-screen bg-white text-beige-900 ${i18n.language === 'ar' ? 'font-arabic' : ''}`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedProducts />
        <Gallery />
        <WhyChooseUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
