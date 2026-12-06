import Portfolio from '../components/Portfolio';
import Industries from '../components/Industries';
import Contact from '../components/Contact';

export default function PortfolioPage() {
  return (
    <>
      <section className="rgb-wash-violet border-b border-[#E5E5E5] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#666666] mb-3">
            Our Work · Demo Showcase
          </p>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] text-balance max-w-3xl">
            Selected Works &amp; Industry Concepts.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#666666] leading-relaxed max-w-2xl">
            Explore our demonstration concepts across education, hospitality, retail, and corporate systems. Every project below is clearly marked as a demo showcase until live client case studies are added.
          </p>
        </div>n
      </section>

      {/* <Portfolio enableFilter /> */}
      <Industries />
      <Contact />
    </>
  );
}
