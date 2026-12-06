import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Linkedin, User } from 'lucide-react';
import { companyPhilosophy, teamData } from '../data/team';

function TeamPhoto({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F3F3F3] shadow-[0_18px_46px_rgba(0,0,0,0.10)]">
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F5F5]">
          <User className="w-10 h-10 text-[#666666] mb-2" strokeWidth={1.5} />
          <span className="text-xs font-mono text-[#666666]">
            PROFILE PLACEHOLDER ({initials})
          </span>
        </div>
      )}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="rgb-wash-violet border-y border-[#E5E5E5] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header & Description */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 pb-14 border-b border-[#E5E5E5]"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#666666] mb-3">
              About Us
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
              Small Team. Big Ideas.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-base sm:text-lg text-[#333333] leading-relaxed">
              We are a team of passionate developers focused on building modern, reliable, and user-friendly digital solutions for businesses.
            </p>
          </div>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
        >
          <div className="rgb-card-violet border rounded-lg p-7 sm:p-8">
            <p className="text-xs font-mono text-[#666666] mb-3">OUR MISSION</p>
            <p className="text-sm sm:text-base text-[#111111] leading-relaxed">
              {companyPhilosophy.mission}
            </p>
          </div>

          <div className="rgb-card-violet border rounded-lg p-7 sm:p-8">
            <p className="text-xs font-mono text-[#666666] mb-3">OUR VISION</p>
            <p className="text-sm sm:text-base text-[#111111] leading-relaxed">
              {companyPhilosophy.vision}
            </p>
          </div>
        </motion.div>

        {/* Studio Team — Alternating Horizontal Rows (Left/Right Zig-Zag) */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#111111]">
              Meet the Team
            </h3>
            <p className="text-sm text-[#666666] mt-1">
              Editable developer profile placeholders configured in data/team.ts.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
          {teamData.map((member, index) => {
            const isPhotoRight = index % 2 === 1;

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                {/* Profile Image Column */}
                <div
                  className={`md:col-span-5 ${
                    isPhotoRight ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <TeamPhoto
                    src={member.image}
                    alt={member.imageAlt}
                    initials={member.initials}
                  />
                </div>

                {/* Member Description & Links Column */}
                <div
                  className={`md:col-span-7 space-y-4 ${
                    isPhotoRight ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#666666]">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{member.role}</span>
                    {member.isPlaceholder && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Placeholder Profile</span>
                      </>
                    )}
                  </div>

                  <h4 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                    {member.namePlaceholder}
                  </h4>

                  <p className="text-sm sm:text-base text-[#555555] leading-relaxed max-w-xl">
                    {member.bio}
                  </p>

                  <p className="text-xs font-mono text-[#111111] pt-1">
                    {member.skills.join(' · ')}
                  </p>

                  {/* Social & Portfolio Links */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#111111] text-white rounded-md hover:bg-[#2A2A2A] transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>

                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#111111] border border-[#E5E5E5] rounded-md shadow-xs hover:border-[#111111] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#666666]" />
                      Portfolio
                    </a>

                    <a
                      href={member.githubUrl}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
