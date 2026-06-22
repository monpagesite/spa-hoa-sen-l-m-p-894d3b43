import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ServicesSection: React.FC = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div data-reveal className="reveal-element">
            <p className="font-ui text-xs uppercase tracking-widest text-primary mb-3 font-medium">
              {siteContent.services.label}
            </p>
          </div>
          <div data-reveal className="reveal-element">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-text mb-6 tracking-tight">
              {siteContent.services.heading}
            </h2>
          </div>
          <div data-reveal className="reveal-element">
            <p className="text-lg text-text-muted max-w-3xl mx-auto font-body">
              {siteContent.services.subheading}
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.services.items.map((service, index) => (
            <div
              key={index}
              data-reveal
              className="reveal-element group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Service Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block bg-accent text-white px-4 py-2 rounded-full text-sm font-ui font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-text mb-3">
                  {service.title}
                </h3>
                <p className="text-text-muted mb-4 leading-relaxed font-body">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start gap-2 text-sm text-text-muted"
                    >
                      <Check size={16} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="font-body">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div data-reveal className="reveal-element text-center mt-16">
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-ui font-semibold hover:bg-secondary transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Tư vấn dịch vụ phù hợp
          </button>
        </div>
      </div>
    </section>
  );
};
