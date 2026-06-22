import React from 'react';
import { Flower2, Facebook, Instagram, Youtube, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap: Record<string, LucideIcon> = {
  Facebook,
  Instagram,
  Youtube,
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Flower2 className="w-8 h-8 text-accent" />
              <span className="font-display text-2xl font-semibold">
                {siteContent.header.logo}
              </span>
            </div>
            <p className="text-white/80 mb-4 font-body leading-relaxed">
              {siteContent.footer.about}
            </p>
            <p className="text-white/60 text-sm italic font-body">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Links Columns */}
          {siteContent.footer.columns.map((column, index) => (
            <div key={index}>
              <h3 className="font-ui font-semibold text-lg mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          const element = document.querySelector(link.href);
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }
                      }}
                      className="text-white/70 hover:text-accent transition-colors font-body text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-white/60 text-sm font-body text-center md:text-left">
              {siteContent.footer.copyright.replace('2024', String(currentYear))}
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {siteContent.footer.social.map((social, index) => {
                const Icon = socialIconMap[social.icon];
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label={social.platform}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
