import Hero from '@/components/home/Hero';
import FeaturedCars from '@/components/home/FeaturedCars';
import Statistics from '@/components/home/Statistics';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'AutoPrestige - Accueil',
  description: 'Découvrez notre sélection premium de véhicules neufs et d\'occasion',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCars />
      <Statistics />
      <Testimonials />
      <CTASection />
    </>
  );
}