import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { statisticsData, type StatItem } from '../data/statistics';

function AnimatedCounter({ item, index }: { item: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(item.value);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * item.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, item.value, prefersReducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-1.5"
    >
      <div className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] tabular-nums">
        {displayValue}
        {item.suffix}
      </div>
      <div className="text-sm font-medium text-[#111111]">{item.label}</div>
      <div className="text-xs text-[#666666]">{item.context}</div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section
      aria-label="Agency Statistics"
      className="rgb-wash-blue border-y border-[#E5E5E5]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 pb-4 border-b border-[#E5E5E5]"
        >
          <p className="text-xs font-medium text-[#666666]">
            Delivery Benchmarks · Demo Metrics
          </p>
          <p className="text-xs text-[#888888]">
            Placeholder figures configurable in data/statistics.ts
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {statisticsData.map((item, index) => (
            <AnimatedCounter key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
