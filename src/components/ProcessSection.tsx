import React, { useEffect, useRef } from 'react';
import { Scan, Sparkles, Heart, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Scan,
  Sparkles,
  Heart,
};

export const ProcessSection: React.FC = () => {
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
              }, index * 150);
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
      id="process"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div data-reveal className="reveal-element">
            <p className="font-ui text-xs uppercase tracking-widest text-primary mb-3 font-medium">
              {siteContent.process.label}
            </p>
          </div>
          <div data-reveal className="reveal-element">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-text mb-6 tracking-tight">
              {siteContent.process.heading}
            </h2>
          </div>
          <div data-reveal className="reveal-element">
            <p className="text-lg text-text-muted max-w-3xl mx-auto font-body">
              {siteContent.process.subheading}
            </p>
          </div>
        </div>

        {/* Process Steps */}
        <div className="space-y-12">
          {siteContent.process.steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                data-reveal
                className="reveal-element"
              >
                <div
                  className={`flex flex-col ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } gap-8 md:gap-12 items-center`}
                >
                  {/* Icon & Number */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-full bg-surface flex items-center justify-center">
                        <Icon size={48} className="text-primary" strokeWidth={1.5} />
                      </div>
                      <div className="absolute -top-2 -right-2 w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                        <span className="font-display text-2xl font-bold text-white">
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'md:text-left' : 'md:text-right'} text-center`}>
                    <h3 className="font-display text-3xl font-semibold text-text mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-text-muted leading-relaxed font-body max-w-xl mx-auto">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Connector Line (not on last item) */}
                {index < siteContent.process.steps.length - 1 && (
                  <div className="flex justify-center my-8">
                    <div className="w-px h-16 bg-gradient-to-b from-border to-transparent" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
