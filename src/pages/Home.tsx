import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Process from '../components/Process';
import Pricing from '../components/Pricing';
import Industries from '../components/Industries';
import CEOSection from '../components/CEOSection';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services showViewAllLink />
      <Process />
      <Pricing />
      <Industries />
      <CEOSection />
      <Testimonials />
      <Contact />
    </>
  );
}
