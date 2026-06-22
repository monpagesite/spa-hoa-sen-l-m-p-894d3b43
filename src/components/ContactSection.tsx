import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', phone: '', service: '', message: '' });

    setTimeout(() => {
      setSubmitStatus('idle');
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div data-reveal className="reveal-element">
            <p className="font-ui text-xs uppercase tracking-widest text-primary mb-3 font-medium">
              {siteContent.contact.label}
            </p>
          </div>
          <div data-reveal className="reveal-element">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-text mb-6 tracking-tight">
              {siteContent.contact.heading}
            </h2>
          </div>
          <div data-reveal className="reveal-element">
            <p className="text-lg text-text-muted max-w-2xl mx-auto font-body">
              {siteContent.contact.subheading}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div data-reveal className="reveal-element">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.namePlaceholder}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body text-text placeholder:text-text-muted"
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.phonePlaceholder}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body text-text placeholder:text-text-muted"
                />
              </div>

              <div>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body text-text"
                >
                  <option value="">{siteContent.contact.form.servicePlaceholder}</option>
                  {siteContent.services.items.map((service, index) => (
                    <option key={index} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder={siteContent.contact.form.messagePlaceholder}
                  className="w-full px-6 py-4 rounded-2xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body text-text placeholder:text-text-muted resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white px-8 py-4 rounded-full font-ui font-semibold hover:bg-secondary transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Đang gửi...' : siteContent.contact.form.submitButton}
              </button>

              {submitStatus === 'success' && (
                <div className="bg-success/10 border border-success/20 text-success px-6 py-4 rounded-2xl text-center font-body">
                  Cảm ơn bạn! Chúng tôi sẽ liên hệ trong vòng 30 phút.
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div data-reveal className="reveal-element space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-ui font-semibold text-text mb-1">
                    {siteContent.contact.info.address.label}
                  </p>
                  <p className="text-text-muted font-body">
                    {siteContent.contact.info.address.value}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-ui font-semibold text-text mb-1">
                    {siteContent.contact.info.phone.label}
                  </p>
                  <a
                    href={`tel:${siteContent.contact.info.phone.value.replace(/\s/g, '')}`}
                    className="text-text-muted hover:text-primary transition-colors font-body"
                  >
                    {siteContent.contact.info.phone.value}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-ui font-semibold text-text mb-1">
                    {siteContent.contact.info.email.label}
                  </p>
                  <a
                    href={`mailto:${siteContent.contact.info.email.value}`}
                    className="text-text-muted hover:text-primary transition-colors font-body"
                  >
                    {siteContent.contact.info.email.value}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-ui font-semibold text-text mb-1">
                    {siteContent.contact.info.hours.label}
                  </p>
                  <p className="text-text-muted font-body">
                    {siteContent.contact.info.hours.value}
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[300px]">
              <iframe
                src={siteContent.contact.map}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Spa Hoa Sen Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
