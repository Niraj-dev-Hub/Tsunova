import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Globe,
  GraduationCap,
  Layers,
  PenTool,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import type { ServiceIconKey, ServiceItem } from '../data/services';

const iconMap: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  'shopping-bag': ShoppingBag,
  'graduation-cap': GraduationCap,
  layers: Layers,
  'pen-tool': PenTool,
  'shield-check': ShieldCheck,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon];
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -6 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="rgb-card-teal group rounded-lg overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-300"
    >
      <div>
        {/* Editorial Photo Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F3F3] border-b border-[#E5E5E5]">
          {!imgError ? (
            <img
              src={service.image}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover grayscale contrast-105 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:grayscale-0"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#F5F5F5]">
              <Icon className="w-8 h-8 text-[#666666]" strokeWidth={1.5} />
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-45"
          />
          <span className="absolute bottom-3 left-4 font-mono text-[11px] font-medium text-white tracking-wider tabular-nums">
            SERVICE {service.index}
          </span>
        </div>

        {/* Card Content */}
        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="rgb-icon w-10 h-10 rounded-md border flex items-center justify-center shadow-xs transition-all duration-200 group-hover:bg-[#111111] group-hover:text-white group-hover:border-[#111111] group-hover:scale-105">
              <Icon className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#999999] transition-all duration-200 group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <h3 className="font-[var(--font-display)] text-lg font-bold text-[#111111] mb-2">
            {service.title}
          </h3>

          <p className="text-sm text-[#666666] leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#F0F0F0] flex items-center justify-between">
        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] group-hover:underline underline-offset-4"
        >
          Inquire about service
          <ArrowUpRight className="w-4 h-4 text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
        </Link>
      </div>
    </motion.article>
  );
}
