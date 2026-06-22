import React, { useEffect, useRef } from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-reveal');
        }
      });
    }, observerOptions);

    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  const handleCtaClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-16 md:pb-24 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-radial-gradient opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div ref={contentRef} className="lg:col-span-7 opacity-0" style={{ transition: 'all 0.8s ease-out' }}>
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-surface text-secondary font-ui text-xs uppercase tracking-widest font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-text mb-6 leading-tight tracking-tight">
              {siteContent.hero.headline}{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {siteContent.hero.headlineAccent}
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-2xl mb-10 font-body">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => handleCtaClick('#contact')}
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-ui font-semibold hover:bg-secondary transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                {siteContent.hero.primaryCta}
              </button>
              <button
                onClick={() => handleCtaClick('#services')}
                className="inline-flex items-center justify-center gap-2 text-secondary font-ui font-medium px-8 py-4 hover:text-primary transition-colors duration-200 group"
              >
                {siteContent.hero.secondaryCta}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6">
              {siteContent.hero.trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check size={16} className="text-success flex-shrink-0" />
                  <span className="text-sm text-text-muted font-body">{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div ref={imageRef} className="lg:col-span-5 opacity-0" style={{ transition: 'all 1s ease-out 0.3s' }}>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={siteContent.hero.heroImage}
                  alt="Spa Hoa Sen - Chăm sóc spa cao cấp"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>

              {/* Floating Testimonial Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-xl">
                <div className="flex gap-1 mb-3">
                  {[...Array(siteContent.hero.testimonialSnippet.stars)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-text font-body text-sm mb-2 italic">
                  "{siteContent.hero.testimonialSnippet.quote}"
                </p>
                <p className="text-text-muted text-xs font-ui">
                  {siteContent.hero.testimonialSnippet.author}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
