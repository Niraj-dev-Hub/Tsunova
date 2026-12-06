import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Github, Linkedin, User } from 'lucide-react';
import { ceoProfile } from '../data/team';

export default function CEOSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="leadership" className="rgb-wash-amber py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-medium text-[#666666] mb-3">
              Leadership
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
              Built With Accountability.
            </h2>
          </div>

          <Link
            to="/about"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#666666] transition-colors whitespace-nowrap shrink-0"
          >
            Meet the full team
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center pt-10 border-t border-[#E5E5E5]"
        >
          {/* CEO Profile Portrait Left */}
          <div className="md:col-span-5">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F3F3F3] shadow-[0_18px_46px_rgba(0,0,0,0.10)]">
              {!imgError ? (
                <img
                  src={ceoProfile.image}
                  alt={ceoProfile.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F5F5]">
                  <User className="w-10 h-10 text-[#666666] mb-2" strokeWidth={1.5} />
                  <span className="text-xs font-mono text-[#666666]">
                    CEO PROFILE PLACEHOLDER
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* CEO Description & Links Right */}
          <div className="md:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#666666]">
              <span>{ceoProfile.role}</span>
              {ceoProfile.isPlaceholder && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Placeholder Profile</span>
                </>
              )}
            </div>

            <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
              {ceoProfile.namePlaceholder}
            </h3>

            {ceoProfile.quote && (
              <blockquote className="font-[var(--font-display)] text-lg sm:text-xl font-medium text-[#111111] leading-snug">
                &ldquo;{ceoProfile.quote}&rdquo;
              </blockquote>
            )}

            <p className="text-sm sm:text-base text-[#555555] leading-relaxed max-w-xl">
              {ceoProfile.bio}
            </p>

            <p className="text-xs font-mono text-[#111111]">
              {ceoProfile.skills.join(' · ')}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={ceoProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#111111] text-white rounded-md hover:bg-[#2A2A2A] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>

              <a
                href={ceoProfile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#111111] border border-[#E5E5E5] rounded-md shadow-xs hover:border-[#111111] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#666666]" />
                Portfolio
              </a>

              <a
                href={ceoProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#111111] border border-[#E5E5E5] rounded-md shadow-xs hover:border-[#111111] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#666666]" />
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
