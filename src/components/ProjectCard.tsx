import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, Globe } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenDemo: (project: ProjectItem) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  index,
  onOpenDemo,
  onOpenCaseStudy,
}: ProjectCardProps) {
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
      className="rgb-card-violet group rounded-lg overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-300"
    >
      <div>
        {/* Browser Mockup Top Strip */}
        <div className="px-4 py-2.5 border-b border-[#E5E5E5] bg-[#F7F9FF] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
            <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
            <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
          </div>
          <span className="text-[11px] font-mono text-[#666666] truncate">
            {project.isDemo ? 'Demo Project Showcase' : 'Client Project'}
          </span>
        </div>

        {/* Large 4:3 Preview Image with Hover Zoom & CSS Fallback */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F3F3] border-b border-[#E5E5E5]">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F5F5F5] to-[#E5E5E5] text-[#111111] text-center">
              <Globe className="w-8 h-8 mb-2 text-[#666666]" strokeWidth={1.5} />
              <p className="text-sm font-semibold">{project.title}</p>
              <p className="text-xs text-[#666666]">{project.category}</p>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] mb-2">
            <span className="font-medium text-[#111111]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.isDemo ? 'Demo Project' : 'Live Client Work'}</span>
          </div>

          <h3 className="font-[var(--font-display)] text-xl font-bold text-[#111111] mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm text-[#666666] leading-relaxed mb-4">
            {project.summary}
          </p>

          {/* Technologies as clean unboxed inline text */}
          <p className="text-xs font-mono text-[#666666]">
            {project.technologies.join(' · ')}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-t border-[#F0F0F0] bg-[#FAFAFA] flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenDemo(project)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#111111] text-white rounded-md hover:bg-[#2A2A2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Live Demo
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-white text-[#111111] border border-[#E5E5E5] rounded-md hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <FileText className="w-3.5 h-3.5 text-[#666666]" />
          Case Study
        </button>
      </div>
    </motion.article>
  );
}
