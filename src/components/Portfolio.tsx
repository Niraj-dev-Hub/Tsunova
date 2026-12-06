import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/projects';
import ProjectCard from './ProjectCard';

interface PortfolioProps {
  enableFilter?: boolean;
}

export default function Portfolio({ enableFilter = false }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [modalState, setModalState] = useState<{
    project: ProjectItem;
    mode: 'demo' | 'case-study';
  } | null>(null);

  const categories = ['All', ...projectsData.map((p) => p.category)];
  const visibleProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="rgb-wash-violet border-y border-[#E5E5E5] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#666666] mb-3">
              Demo Showcase · Concept Builds
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
              Selected Works
            </h2>
            <p className="mt-3 text-base text-[#666666] leading-relaxed">
              Interactive demo projects illustrating our design standards across key industries. These are demonstration concepts until live client case studies are published.
            </p>
          </div>

          {!enableFilter && (
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#666666] transition-colors whitespace-nowrap shrink-0"
            >
              Explore all demo projects
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          )}
        </motion.div>

        {enableFilter && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E5E5E5] rounded-lg mb-10 w-fit"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#666666] hover:text-[#111111] hover:bg-[#F5F5F5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDemo={(p) => setModalState({ project: p, mode: 'demo' })}
              onOpenCaseStudy={(p) => setModalState({ project: p, mode: 'case-study' })}
            />
          ))}
        </div>
      </div>

      {/* Live Demo / Case Study Modal */}
      <AnimatePresence>
        {modalState && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setModalState(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5E5E5] rounded-lg shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 bg-white border-b border-[#E5E5E5] px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#666666]">
                    {modalState.project.category} · DEMO CONCEPT
                  </p>
                  <h3
                    id="portfolio-modal-title"
                    className="font-[var(--font-display)] text-xl font-bold text-[#111111]"
                  >
                    {modalState.project.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Switch between Live Demo and Case Study inside modal */}
                  <div className="hidden sm:flex items-center gap-1 p-1 bg-[#F3F3F3] rounded-md">
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({ project: modalState.project, mode: 'demo' })
                      }
                      className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                        modalState.mode === 'demo'
                          ? 'bg-white text-[#111111] shadow-xs'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      Live Demo
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({
                          project: modalState.project,
                          mode: 'case-study',
                        })
                      }
                      className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                        modalState.mode === 'case-study'
                          ? 'bg-white text-[#111111] shadow-xs'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      Case Study
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalState(null)}
                    aria-label="Close modal"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E5E5E5] text-[#111111] hover:bg-[#F5F5F5]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {modalState.mode === 'demo' ? (
                  <>
                    <div className="border border-[#E5E5E5] rounded-lg overflow-hidden">
                      <div className="px-4 py-2 bg-[#FAFAFA] border-b border-[#E5E5E5] flex items-center justify-between text-[11px] font-mono text-[#666666]">
                        <span>preview.tsunova.agency/{modalState.project.id}</span>
                        <span className="inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" />
                          Interactive Concept
                        </span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5F5F5]">
                        <img
                          src={modalState.project.image}
                          alt={modalState.project.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 bg-white border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h4 className="font-semibold text-sm text-[#111111]">
                            {modalState.project.demoScreens.heading}
                          </h4>
                          <p className="text-xs text-[#666666] mt-1">
                            {modalState.project.demoScreens.caption}
                          </p>
                        </div>
                        <div className="shrink-0 text-left sm:text-right">
                          <p className="text-[11px] font-mono text-[#666666]">
                            {modalState.project.demoScreens.metricLabel}
                          </p>
                          <p className="text-base font-bold text-[#111111] tabular-nums">
                            {modalState.project.demoScreens.metricValue}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#666666]">
                      Note: This is a demonstration showcase built to illustrate layout, typography, and component quality for similar client builds.
                    </p>
                  </>
                ) : (
                  <div className="space-y-6">
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-md border border-[#E5E5E5]">
                      <img
                        src={modalState.project.image}
                        alt={modalState.project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono text-[#666666]">THE CHALLENGE</h4>
                        <p className="text-sm text-[#333333] leading-relaxed">
                          {modalState.project.challenge}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono text-[#666666]">THE SOLUTION</h4>
                        <p className="text-sm text-[#333333] leading-relaxed">
                          {modalState.project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E5E5]">
                      <h4 className="text-xs font-mono text-[#666666] mb-3">
                        KEY DELIVERABLES IN THIS DEMO
                      </h4>
                      <ul className="space-y-2">
                        {modalState.project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#111111]">
                            <Check className="w-4 h-4 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#666666]">
                    Stack: {modalState.project.technologies.join(' · ')}
                  </span>
                  <Link
                    to={`/contact?service=${encodeURIComponent(modalState.project.category)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#111111] text-white rounded-md hover:bg-[#2A2A2A] transition-colors"
                  >
                    Build Similar Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
