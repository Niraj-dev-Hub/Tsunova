import About from '../components/About';
import Stats from '../components/Stats';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function AboutPage() {
  return (
    <>
      <section className="rgb-wash-rose border-b border-[#E5E5E5] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#666666] mb-3">
            Who We Are
          </p>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] text-balance max-w-3xl">
            Focused Engineering for Modern Businesses.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#666666] leading-relaxed max-w-2xl">
            Tsunova IT Solutions partners with ambitious organizations in Nepal to replace cluttered templates with clear, high-performing digital products.
          </p>
        </div>
      </section>

      <Stats />
      <About />
      <Process />
      <Testimonials />
      <Contact />
    </>
  );
}
