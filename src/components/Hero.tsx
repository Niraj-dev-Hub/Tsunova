import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Image as ImageIcon, Monitor, Smartphone } from 'lucide-react';

export default function Hero() {
  const [previewMode, setPreviewMode] = useState<'studio' | 'desktop' | 'mobile'>('studio');
  const [imgError, setImgError] = useState(false);

  return (
    <section className="rgb-ambient relative overflow-hidden">
      {/* Subtle monochrome Swiss architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #DCE5F2 1px, transparent 1px), linear-gradient(to bottom, #DCE5F2 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#666666] mb-5">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#6857D8]" />
              <span className="rgb-accent">
                Digital Design &amp; Engineering Agency
              </span>
              <span aria-hidden="true">·</span>
              Kathmandu, Nepal
            </p>

            <h1 className="font-[var(--font-display)] text-[clamp(2rem,8vw,3.75rem)] sm:text-[3.25rem] lg:text-[3.75rem] font-bold leading-[1.04] tracking-[-0.04em] text-[#111111] text-balance max-w-2xl">
              Your Business Deserves a{' '}
              <span className="rgb-accent">Better Digital Presence.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#666666] leading-relaxed max-w-[52ch]">
              We design and develop modern websites and digital solutions that help
              businesses grow, connect with customers, and stand out online.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                to="/contact"
                className="rgb-primary-button group inline-flex items-center justify-center gap-2.5 px-4 sm:px-6 py-3.5 text-sm font-medium text-white rounded-md transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6658D6]"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/work"
                className="group inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 text-sm font-medium bg-white text-[#111111] border border-[#E5E5E5] rounded-md shadow-[0_4px_14px_rgba(0,0,0,0.03)] hover:border-[#111111] hover:shadow-[0_8px_22px_rgba(0,0,0,0.07)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Explore Our Work
                <ArrowUpRight className="w-4 h-4 text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
              </Link>
            </div>
          </motion.div>

          {/* Right Layered Workstation & Website Mockup Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="relative">
              {/* Background Architectural Offset Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#E5E5E5] rounded-xl bg-[#FAFAFA]"
              />

              {/* Primary Layered Showcase Card */}
              <div className="rgb-card relative rounded-xl overflow-hidden">
                {/* Browser Chrome Header */}
                <div className="px-4 py-3 border-b border-[#E5E5E5] bg-[#F8FAFF] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full border border-[#CCCCCC] bg-white" />
                    <span className="w-2.5 h-2.5 rounded-full border border-[#CCCCCC] bg-white" />
                    <span className="w-2.5 h-2.5 rounded-full border border-[#CCCCCC] bg-white" />
                  </div>

                  <div className="text-[11px] font-mono text-[#666666] truncate">
                    tsunova.agency / studio
                  </div>

                  {/* Interactive View Switcher */}
                  <div className="flex items-center gap-1 p-0.5 bg-[#EFEFEF] rounded-md">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('studio')}
                      aria-label="Studio workstation photograph"
                      aria-pressed={previewMode === 'studio'}
                      className={`p-1 rounded transition-colors cursor-pointer ${
                        previewMode === 'studio'
                          ? 'bg-white text-[#111111] shadow-xs'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('desktop')}
                      aria-label="Desktop layout wireframe"
                      aria-pressed={previewMode === 'desktop'}
                      className={`p-1 rounded transition-colors cursor-pointer ${
                        previewMode === 'desktop'
                          ? 'bg-white text-[#111111] shadow-xs'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('mobile')}
                      aria-label="Mobile layout wireframe"
                      aria-pressed={previewMode === 'mobile'}
                      className={`p-1 rounded transition-colors cursor-pointer ${
                        previewMode === 'mobile'
                          ? 'bg-white text-[#111111] shadow-xs'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Showcase Interior */}
                {previewMode === 'studio' ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F3F3] group">
                    {!imgError ? (
                      <img
                        src="/src/assets/images/hero_computer_workspace_1796533083612.jpg"
                        alt="Minimalist monochrome developer workstation with laptop and studio display"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#FAFAFA] text-center">
                        <Monitor className="w-8 h-8 mb-2 text-[#666666]" />
                        <p className="text-sm font-medium text-[#111111]">
                          Tsunova Engineering Studio
                        </p>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-xs font-medium tracking-tight">
                        Modern Web Architecture &amp; UI Systems
                      </span>
                      <span className="text-[11px] font-mono text-white/85">
                        React · MERN-Ready
                      </span>
                    </div>
                  </div>
                ) : previewMode === 'desktop' ? (
                  <div className="p-5 sm:p-6 bg-white space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-[#F0F0F0]">
                      <div className="h-2.5 w-20 bg-[#111111] rounded-xs" />
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-8 bg-[#D4D4D4] rounded-xs" />
                        <div className="h-2 w-8 bg-[#D4D4D4] rounded-xs" />
                        <div className="h-5 w-14 bg-[#111111] rounded-xs" />
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-7 space-y-2.5">
                        <div className="h-2 w-16 bg-[#A3A3A3] rounded-xs" />
                        <div className="h-4 w-full bg-[#111111] rounded-xs" />
                        <div className="h-4 w-4/5 bg-[#111111] rounded-xs" />
                        <div className="h-2 w-11/12 bg-[#D4D4D4] rounded-xs pt-1" />
                        <div className="flex gap-2 pt-2">
                          <div className="h-6 w-20 bg-[#111111] rounded-xs" />
                          <div className="h-6 w-20 border border-[#D4D4D4] rounded-xs" />
                        </div>
                      </div>

                      <div className="col-span-5 aspect-[4/3] rounded border border-[#E5E5E5] bg-[#111111] p-3 flex flex-col justify-between text-white">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono text-[#A3A3A3]">GRID 12</span>
                          <span className="w-3 h-3 border border-white/40 rounded-full" />
                        </div>
                        <div className="space-y-1">
                          <div className="h-px w-full bg-white/25" />
                          <div className="h-px w-3/4 bg-white/25" />
                          <div className="text-[10px] font-mono tracking-tight pt-1">
                            UI / MERN
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#F0F0F0]">
                      {['Speed', 'Structure', 'Scale'].map((label, idx) => (
                        <div
                          key={label}
                          className="p-2.5 rounded border border-[#EFEFEF] bg-[#FAFAFA] space-y-1.5"
                        >
                          <div className="text-[10px] font-mono text-[#666666]">
                            0{idx + 1}
                          </div>
                          <div className="text-[11px] font-semibold text-[#111111]">
                            {label}
                          </div>
                          <div className="h-1.5 w-full bg-[#E5E5E5] rounded-xs" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-white">
                    <div className="mx-auto max-w-[210px] border border-[#D4D4D4] rounded-xl p-3.5 bg-[#FAFAFA] space-y-3 shadow-sm">
                      <div className="flex items-center justify-between pb-2 border-b border-[#E5E5E5]">
                        <div className="h-2 w-14 bg-[#111111] rounded-xs" />
                        <div className="w-4 h-3 flex flex-col justify-between">
                          <span className="h-px w-full bg-[#111111]" />
                          <span className="h-px w-full bg-[#111111]" />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-3 w-full bg-[#111111] rounded-xs" />
                        <div className="h-3 w-3/4 bg-[#111111] rounded-xs" />
                        <div className="h-2 w-full bg-[#D4D4D4] rounded-xs" />
                      </div>
                      <div className="aspect-[16/10] bg-[#111111] rounded flex items-end p-2.5">
                        <span className="text-[9px] font-mono text-white/80">
                          RESPONSIVE VIEWPORT
                        </span>
                      </div>
                      <div className="h-7 w-full bg-[#111111] rounded-xs" />
                    </div>
                  </div>
                )}
              </div>

              {/* Layered Overlapping Floating Architecture Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:flex items-center justify-between gap-6 mt-4 ml-auto max-w-[340px] bg-white border border-[#E5E5E5] rounded-lg px-5 py-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.08)]"
              >
                <div>
                  <p className="text-[11px] font-mono text-[#666666]">STACK &amp; CRAFT</p>
                  <p className="text-xs font-semibold text-[#111111]">
                    React · Tailwind · MERN-Ready
                  </p>
                </div>
                <span className="text-xs font-mono text-[#111111] tabular-nums">
                  100% Responsive
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
