import React, { useEffect, useRef } from 'react';
import { Star, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef1 = useRef<HTMLDivElement>(null);
  const marqueeRef2 = useRef<HTMLDivElement>(null);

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

  const firstRow = siteContent.testimonials.reviews.slice(0, 3);
  const secondRow = siteContent.testimonials.reviews.slice(3);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-16">
        {/* Section Header */}
        <div className="text-center">
          <div data-reveal className="reveal-element">
            <p className="font-ui text-xs uppercase tracking-widest text-primary mb-3 font-medium">
              {siteContent.testimonials.label}
            </p>
          </div>
          <div data-reveal className="reveal-element">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-text mb-6 tracking-tight">
              {siteContent.testimonials.heading}
            </h2>
          </div>
        </div>
      </div>

      {/* Marquee Row 1 */}
      <div className="mb-8 overflow-hidden">
        <div
          ref={marqueeRef1}
          className="flex gap-6 animate-marquee"
          style={{
            width: 'fit-content',
          }}
        >
          {[...firstRow, ...firstRow].map((review, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[400px] bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-text-muted leading-relaxed mb-6 font-body">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-ui font-semibold text-text">{review.author}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin size={14} className="text-primary" />
                    <p className="text-sm text-text-muted font-body">{review.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (reverse direction) */}
      <div className="overflow-hidden">
        <div
          ref={marqueeRef2}
          className="flex gap-6 animate-marquee-reverse"
          style={{
            width: 'fit-content',
          }}
        >
          {[...secondRow, ...secondRow].map((review, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[400px] bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-text-muted leading-relaxed mb-6 font-body">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-ui font-semibold text-text">{review.author}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin size={14} className="text-primary" />
                    <p className="text-sm text-text-muted font-body">{review.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
