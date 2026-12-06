import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { servicesData } from '../data/services';
import Process from '../components/Process';
import Contact from '../components/Contact';

export default function ServicesPage() {
  return (
    <>
      {/* Editorial Page Header */}
      <section className="rgb-wash-teal border-b border-[#E5E5E5] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#666666] mb-3">
            Services &amp; Capabilities
          </p>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] text-balance max-w-3xl">
            Digital Solutions Engineered for Clarity and Growth.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#666666] leading-relaxed max-w-2xl">
            From responsive company websites to custom management systems, every deliverable is structured for long-term maintainability.
          </p>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="rgb-wash-blue py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-6">
          {servicesData.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rgb-card-blue border rounded-lg p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-[#666666] tabular-nums">
                  SERVICE {service.index}
                </span>
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#111111] mt-2">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm text-[#666666] leading-relaxed">
                  {service.detailedDescription}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-2.5">
                <h3 className="text-xs font-mono text-[#666666] uppercase tracking-wider mb-3">
                  Typical Deliverables
                </h3>
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#111111]">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="rgb-primary-button group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Request Quote
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Process />
      <Contact />
    </>
  );
}
