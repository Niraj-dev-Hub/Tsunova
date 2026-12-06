import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <>
      <section className="rgb-wash-teal border-b border-[#E5E5E5] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#666666] mb-3">
            Contact Us
          </p>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] text-balance max-w-3xl">
            Let&apos;s Build Something Dependable.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#666666] leading-relaxed max-w-2xl">
            Share your requirements below or reach out directly via WhatsApp or email to discuss scope, timeline, and pricing.
          </p>
        </div>
      </section>

      <Contact />
    </>
  );
}
