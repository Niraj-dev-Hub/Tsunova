import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { maintenanceRateCard, pricingData, pricingNote } from '../data/pricing';

export default function Pricing() {
  return (
    <section id="pricing" className="rgb-section-wash border-y border-[#E5E5E5] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-14"
        >
          <p className="text-xs font-medium text-[#666666] mb-3">
            Transparent Packages
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
            Simple Packages. Powerful Results.
          </h2>
          <p className="mt-3 text-base text-[#666666] leading-relaxed">
            Clear scope tiers designed for startups, schools, and growing Nepali businesses.
          </p>
        </motion.div>

        {/* Three Main Website Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingData.map((tier, index) => {
            const isHighlighted = tier.highlighted;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${isHighlighted ? 'rgb-card-dark' : 'rgb-card'} rounded-lg p-7 sm:p-8 flex flex-col justify-between border transition-shadow duration-300 ${
                  isHighlighted
                    ? 'text-white'
                    : 'text-[#111111]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={`font-mono text-xs font-medium tracking-wide ${
                        isHighlighted ? 'text-white/75' : 'text-[#666666]'
                      }`}
                    >
                      {tier.name}
                    </span>
                    {isHighlighted && (
                      <span className="text-xs font-medium text-white/90">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span
                      className={`text-sm font-medium ${
                        isHighlighted ? 'text-white/75' : 'text-[#666666]'
                      }`}
                    >
                      {tier.currency}
                    </span>
                    <span className="font-[var(--font-display)] text-4xl font-bold tracking-tight tabular-nums">
                      {tier.price}
                    </span>
                  </div>

                  <p
                    className={`text-sm leading-relaxed pb-6 border-b ${
                      isHighlighted
                        ? 'text-white/75 border-white/15'
                        : 'text-[#666666] border-[#E5E5E5]'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isHighlighted ? 'text-white' : 'text-[#111111]'
                          }`}
                          strokeWidth={2}
                        />
                        <span
                          className={
                            isHighlighted ? 'text-white/90' : 'text-[#333333]'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6">
                  <Link
                    to={`/contact?package=${encodeURIComponent(
                      `${tier.name} (${tier.currency} ${tier.price})`
                    )}`}
                    className={`group w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      isHighlighted
                        ? 'bg-white text-[#111111] hover:bg-[#EFEFEF] shadow-sm'
                        : 'bg-[#111111] text-white hover:bg-[#2A2A2A] shadow-sm'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-[#666666] text-center sm:text-left">
          {pricingNote}
        </p>

        {/* Maintenance & Feature Charges Table (Demo Rate Card) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rgb-card-amber mt-16 border rounded-lg overflow-hidden"
        >
          <div className="px-6 py-6 sm:px-8 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#666666] mb-1.5">
                DEMO RATE CARD · ADD-ONS &amp; CARE
              </p>
              <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#111111]">
                Maintenance &amp; Individual Feature Charges
              </h3>
              <p className="text-sm text-[#666666] mt-1">
                Indicative demo pricing for standalone modules, monthly upkeep, and feature upgrades.
              </p>
            </div>
            <Link
              to="/contact?service=Custom%20Management%20Systems"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#666666] transition-colors whitespace-nowrap shrink-0"
            >
              Request custom estimate
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="px-6 pt-3 text-xs text-[#888888] sm:hidden">
            Swipe to view all details
          </p>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA] border-b border-[#E5E5E5] text-xs font-mono text-[#666666]">
                  <th className="py-3.5 px-6 sm:px-8 font-medium">Module / Service</th>
                  <th className="py-3.5 px-4 font-medium hidden md:table-cell">Category</th>
                  <th className="py-3.5 px-4 font-medium hidden sm:table-cell">Scope Notes</th>
                  <th className="py-3.5 px-4 font-medium">Billing</th>
                  <th className="py-3.5 px-6 sm:px-8 font-medium text-right">Demo Charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0] text-sm">
                {maintenanceRateCard.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-[#FAFAFA] transition-colors"
                  >
                    <td className="py-4 px-6 sm:px-8 font-medium text-[#111111]">
                      <div>{row.item}</div>
                      <div className="text-xs text-[#666666] font-normal sm:hidden mt-0.5">
                        {row.notes}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#666666] hidden md:table-cell whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#666666] hidden sm:table-cell max-w-xs">
                      {row.notes}
                    </td>
                    <td className="py-4 px-4 text-xs font-mono text-[#666666] whitespace-nowrap">
                      {row.billingType}
                    </td>
                    <td className="py-4 px-6 sm:px-8 font-mono font-semibold text-[#111111] text-right tabular-nums whitespace-nowrap">
                      {row.charge}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
