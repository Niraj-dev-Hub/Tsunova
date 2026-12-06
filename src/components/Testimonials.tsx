import { motion } from 'motion/react';
import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const current = testimonialsData[activeIndex];

  return (
    <section id="testimonials" className="rgb-wash-rose border-t border-[#E5E5E5] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-medium text-[#666666] mb-3">
              Client Feedback · Placeholder Preview
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
              What Our Clients Say
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[#666666] tabular-nums mr-1">
              0{activeIndex + 1} / 0{testimonialsData.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-white border border-[#E5E5E5] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-white border border-[#E5E5E5] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rgb-card-rose border rounded-lg p-7 sm:p-10 lg:p-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <Quote className="w-6 h-6 rgb-text-rose" strokeWidth={1.5} />
                <span className="text-xs font-mono text-[#666666]">
                  {current.isPlaceholder ? 'Editable Placeholder Testimonial' : 'Verified Client'}
                </span>
              </div>

              <blockquote className="font-[var(--font-display)] text-xl sm:text-2xl font-medium text-[#111111] leading-snug mb-8">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#111111]">
                    {current.authorPlaceholder}
                  </p>
                  <p className="text-xs text-[#666666]">
                    {current.rolePlaceholder} · {current.organizationPlaceholder}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#666666]">
                  {current.projectType}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center gap-2">
            {testimonialsData.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === activeIndex ? 'w-8 bg-[#B65B72]' : 'w-2.5 bg-[#E4C8CE] hover:bg-[#C98796]'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
