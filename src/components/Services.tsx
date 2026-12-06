import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../data/services';
import ServiceCard from './ServiceCard';

interface ServicesProps {
  showViewAllLink?: boolean;
}

export default function Services({ showViewAllLink = true }: ServicesProps) {
  return (
    <section id="services" className="rgb-wash-teal py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#666666] mb-3">
              Capabilities &amp; Craft
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
              What We Do
            </h2>
            <p className="mt-3 text-base text-[#666666] leading-relaxed">
              Digital solutions designed to help businesses move forward.
            </p>
          </div>

          {showViewAllLink && (
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#666666] transition-colors whitespace-nowrap shrink-0"
            >
              View detailed deliverables
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
