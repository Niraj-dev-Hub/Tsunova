import Pricing from '../components/Pricing';
import Contact from '../components/Contact';

const scopeFaqs = [
  {
    q: 'Are domain registration and web hosting included?',
    a: 'Domain and hosting are billed separately or managed through your preferred provider unless explicitly included in a custom written proposal.',
  },
  {
    q: 'Can we upgrade to a MERN backend or admin panel later?',
    a: 'Yes. All frontend packages are built with modular React components so Express APIs, MongoDB databases, and admin dashboards can be integrated smoothly in a second phase.',
  },
  {
    q: 'How are custom management systems priced?',
    a: 'Custom dashboards, booking engines, school ERPs, or multi-role portals are quoted separately after a brief discovery call to define exact requirements.',
  },
  {
    q: 'What is the typical delivery timeline?',
    a: 'Starter websites typically take 7–10 working days after content handover. Standard and Premium builds range from 2 to 4 weeks depending on scope.',
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="rgb-wash-amber border-b border-[#E5E5E5] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#666666] mb-3">
            Packages &amp; Engagement
          </p>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] text-balance max-w-3xl">
            Clear Scopes. Honest Pricing.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#666666] leading-relaxed max-w-2xl">
            Straightforward website packages tailored to Nepali businesses, schools, and growing brands.
          </p>
        </div>
      </section>

      <Pricing />

      {/* Scope Clarifications */}
      <section className="rgb-wash-amber py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#111111] mb-10">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scopeFaqs.map((faq) => (
              <div
                key={faq.q}
                className="rgb-card-amber border rounded-lg p-6 space-y-2.5"
              >
                <h3 className="font-[var(--font-display)] text-base font-semibold text-[#111111]">
                  {faq.q}
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
