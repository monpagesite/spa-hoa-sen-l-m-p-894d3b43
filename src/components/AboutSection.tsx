import React, { useEffect, useRef } from 'react';
import { Award, Leaf, Shield, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  Leaf,
  Shield,
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('reveal-visible');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div data-reveal className="reveal-element">
            <p className="font-ui text-xs uppercase tracking-widest text-primary mb-4 font-medium">
              {siteContent.about.label}
            </p>
          </div>
          <div data-reveal className="reveal-element">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-text mb-6 tracking-tight">
              {siteContent.about.heading}
            </h2>
          </div>
          <div data-reveal className="reveal-element">
            <p className="text-lg text-text-muted leading-relaxed max-w-3xl mx-auto font-body">
              {siteContent.about.intro}
            </p>
          </div>
        </div>

        {/* Trust Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {siteContent.about.pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <div
                key={index}
                data-reveal
                className="reveal-element text-center p-8 bg-surface rounded-3xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex justify-center mb-4">
                  <Icon
                    size={40}
                    className={`${
                      pillar.icon === 'Leaf' ? 'text-success' : 'text-primary'
                    }`}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-ui text-xl font-semibold text-text mb-3">
                  {pillar.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed font-body">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
