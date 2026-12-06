import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { servicesData } from '../data/services';
import TsunovaMark from './TsunovaMark';

export default function Footer() {
  return (
    <footer className="rgb-wash-violet border-t border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-[var(--font-display)] text-[#111111]"
            >
              <TsunovaMark className="w-10 h-10 shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight">TSUNOVA</span>
                <span className="mt-1 text-[9px] font-medium tracking-[0.18em] text-[#666666]">
                  IT SOLUTIONS
                </span>
              </span>
            </Link>
            <p className="text-sm text-[#666666] leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
            <p className="text-sm font-medium text-[#111111] pt-1">
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-[#111111]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#666666]">
              {siteConfig.navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#111111] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#111111] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-[#111111]">Services</h3>
            <ul className="space-y-2.5 text-sm text-[#666666]">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="hover:text-[#111111] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & Socials */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-[#111111]">Contact</h3>
            <div className="space-y-2 text-sm availabilitytext-[#666666]">
              <p>{siteConfig.location}</p>
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-[#111111] transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="tabular-nums">{siteConfig.phone}</p>
              <p className="text-xs text-[#888888]">{siteConfig.businessHours}</p>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:text-[#666666] transition-colors"
                >
                  {social.label}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#666666]">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>{siteConfig.location} · {siteConfig.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
