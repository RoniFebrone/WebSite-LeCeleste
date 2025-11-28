import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HeroCuisine from '@/components/HeroCuisine';
import About from '@/components/About';
import SignatureDishes from '@/components/SignatureDishes';
import MenuSection from '@/components/MenuSection';
import Reservation from '@/components/Reservation';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HeroCuisine />
        <About />
        <SignatureDishes />
        <MenuSection />
        <Reservation />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

