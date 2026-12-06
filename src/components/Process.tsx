import { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor } from 'lucide-react';
import { processData } from '../data/process';

export default function Process() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="process" className="rgb-wash-violet py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#666666] mb-3">
              How We Work
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
              From Idea to Launch
            </h2>
            <p className="mt-3 text-base text-[#666666] leading-relaxed max-w-xl">
              A disciplined five-stage workflow that keeps scope clear, timelines predictable, and quality measurable—from initial wireframe to long-term care.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5E5E5] shadow-[0_14px_38px_rgba(0,0,0,0.08)] bg-[#F5F5F5]">
              {!imgError ? (
                <img
                  src="/src/assets/images/service_workstation_setup_1796533085318.jpg"
                  alt="Minimalist studio computer workstation setup"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Monitor className="w-8 h-8 text-[#666666]" />
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div className="border-t border-[#E5E5E5]">
          {processData.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-8 border-b border-[#E5E5E5] items-baseline transition-colors hover:bg-[#F7F5FF] px-2 -mx-2 rounded-sm"
            >
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="font-mono text-sm font-medium rgb-text-violet tabular-nums">
                  {item.step}
                </span>
                <span className="hidden md:inline-block h-px w-8 bg-[#E5E5E5] transition-all duration-200 group-hover:w-12 group-hover:bg-[#7952BD]" />
              </div>

              <div className="md:col-span-3">
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#111111]">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm text-[#666666] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span className="text-xs font-mono text-[#666666]">
                  {item.deliverable}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
