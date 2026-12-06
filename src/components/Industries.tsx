import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Clock, Layers, X } from 'lucide-react';
import { industriesData, type IndustryItem } from '../data/industries';
import IndustryMockup from './IndustryMockup';

function IndustryPreviewImage({
  industry,
}: {
  industry: IndustryItem;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return <IndustryMockup type={industry.mockupType} name={industry.name} />;
  }

  return (
    <div className="relative w-full aspect-[16/10] rounded-md border border-[#E5E5E5] bg-[#F3F3F3] overflow-hidden">
      <img
        src={industry.image}
        alt={industry.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
      />
    </div>
  );
}

export default function Industries() {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);
  const [modalPreviewTab, setModalPreviewTab] = useState<'ui' | 'wireframe'>('ui');

  const openModal = (industry: IndustryItem) => {
    setModalPreviewTab('ui');
    setSelectedIndustry(industry);
  };

  return (
    <section id="industries" className="rgb-wash-blue py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-14"
        >
          <p className="text-xs font-medium text-[#666666] mb-3">
            Industry Capabilities
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
            Solutions for Every Industry
          </h2>
          <p className="mt-3 text-base text-[#666666] leading-relaxed">
            Tailored website and dashboard architectures engineered around the specific workflows of your sector.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industriesData.map((industry, index) => (
            <motion.article
              key={industry.id}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={{ y: -6 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rgb-card-blue group rounded-lg p-5 flex flex-col justify-between transition-[border-color,box-shadow] duration-300"
            >
              <div>
                <div className="mb-5 shadow-[0_4px_16px_rgba(0,0,0,0.05)] rounded-md overflow-hidden">
                  <IndustryPreviewImage industry={industry} />
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#666666] mb-2">
                  <span>{industry.keyModules.length} Core Features</span>
                  <span>{industry.deliveryTimeline}</span>
                </div>

                <h3 className="font-[var(--font-display)] text-lg font-bold text-[#111111] mb-2">
                  {industry.name}
                </h3>

                <p className="text-sm text-[#666666] leading-relaxed">
                  {industry.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0F0F0] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openModal(industry)}
                  className="group/btn inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#666666] transition-colors cursor-pointer"
                >
                  View Solution
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
                <span className="text-[11px] font-mono text-[#888888]">
                  {industry.recommendedPackage}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Rich Industry Solution Modal */}
      <AnimatePresence>
        {selectedIndustry && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="industry-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setSelectedIndustry(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5E5E5] rounded-lg p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-mono text-[#666666] mb-1">
                    INDUSTRY SOLUTION · RECOMMENDED TIER: {selectedIndustry.recommendedPackage}
                  </p>
                  <h3
                    id="industry-modal-title"
                    className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#111111]"
                  >
                    {selectedIndustry.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndustry(null)}
                  aria-label="Close solution details"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E5E5E5] text-[#111111] hover:bg-[#F5F5F5] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Preview Switcher: UI Visual vs Wireframe Structure */}
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-mono text-[#666666]">
                  PREVIEW VIEW
                </span>
                <div className="flex items-center gap-1 p-1 bg-[#F3F3F3] rounded-md">
                  <button
                    type="button"
                    onClick={() => setModalPreviewTab('ui')}
                    className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      modalPreviewTab === 'ui'
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    Dashboard / UI Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalPreviewTab('wireframe')}
                    className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      modalPreviewTab === 'wireframe'
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    Layout Blueprint
                  </button>
                </div>
              </div>

              <div className="mb-6">
                {modalPreviewTab === 'ui' ? (
                  <div className="aspect-[16/10] w-full rounded-md border border-[#E5E5E5] overflow-hidden bg-[#F3F3F3]">
                    <img
                      src={selectedIndustry.image}
                      alt={selectedIndustry.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <IndustryMockup
                    type={selectedIndustry.mockupType}
                    name={selectedIndustry.name}
                  />
                )}
              </div>

              {/* Detailed Description */}
              <div className="mb-6 space-y-2">
                <h4 className="text-xs font-mono text-[#666666] uppercase tracking-wider">
                  Solution Overview
                </h4>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {selectedIndustry.detailedDescription}
                </p>
              </div>

              {/* Timeline & Package Meta */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-md bg-[#FAFAFA] border border-[#E5E5E5] mb-6">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#111111] shrink-0" />
                  <div>
                    <p className="text-[11px] font-mono text-[#666666]">TYPICAL TIMELINE</p>
                    <p className="text-sm font-semibold text-[#111111]">
                      {selectedIndustry.deliveryTimeline}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-[#111111] shrink-0" />
                  <div>
                    <p className="text-[11px] font-mono text-[#666666]">RECOMMENDED TIER</p>
                    <p className="text-sm font-semibold text-[#111111]">
                      {selectedIndustry.recommendedPackage}
                    </p>
                  </div>
                </div>
              </div>

              {/* Expanded 6-Feature Checklist */}
              <div className="mb-7">
                <h4 className="text-xs font-mono text-[#666666] uppercase tracking-wider mb-3">
                  Included Features &amp; Modules
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedIndustry.keyModules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2.5 text-sm text-[#111111]">
                      <Check className="w-4 h-4 mt-0.5 text-[#111111] shrink-0" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => setSelectedIndustry(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <Link
                  to={`/contact?industry=${encodeURIComponent(selectedIndustry.name)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#111111] text-white rounded-md hover:bg-[#2A2A2A] transition-colors"
                >
                  Request This Solution
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
