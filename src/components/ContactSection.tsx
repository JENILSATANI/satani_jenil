'use client';

import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiMapPin, FiSend } from 'react-icons/fi';
import { useState } from 'react';
import MagneticEffect from './MagneticEffect';

export default function ContactSection() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate form submission
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-primary tracking-tight">Get In Touch</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold font-display text-primary mb-4 tracking-tight">Let's talk about your next project.</h3>
              <p className="text-secondary leading-relaxed text-lg">
                I'm currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>
            
            <div className="space-y-6">
              <ContactInfo icon={<FiMail size={20} />} label="Email" value="contact@jenilsatani.com" href="mailto:contact@jenilsatani.com" />
              <ContactInfo icon={<FiMapPin size={20} />} label="Location" value="Ahmedabad, Gujarat, India" />
              <ContactInfo icon={<FiLinkedin size={20} />} label="LinkedIn" value="linkedin.com/in/jenilsatani" href="https://linkedin.com" />
              <ContactInfo icon={<FiGithub size={20} />} label="GitHub" value="github.com/jenilsatani" href="https://github.com" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-semibold text-primary">Name</label>
                  <input type="text" id="name" required className="bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-sm" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-semibold text-primary">Email</label>
                  <input type="email" id="email" required className="bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-sm" placeholder="john@example.com" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-semibold text-primary">Subject</label>
                <input type="text" id="subject" required className="bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-sm" placeholder="Project Inquiry" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-semibold text-primary">Message</label>
                <textarea id="message" required rows={5} className="bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-sm resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <MagneticEffect>
                <button 
                  type="submit" 
                  disabled={formState !== 'idle'}
                  className="w-full bg-accent text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-apple disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {formState === 'idle' ? (
                    <><FiSend /> Send Message</>
                  ) : formState === 'submitting' ? (
                    'Sending...'
                  ) : (
                    'Message Sent!'
                  )}
                </button>
              </MagneticEffect>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href?: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-surface border border-secondary/20 text-secondary flex items-center justify-center shrink-0 shadow-sm">
        {icon}
      </div>
      <div>
        <h4 className="text-sm text-secondary font-semibold mb-1 uppercase tracking-wide">{label}</h4>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors font-semibold text-lg">
            {value}
          </a>
        ) : (
          <p className="text-primary font-semibold text-lg">{value}</p>
        )}
      </div>
    </div>
  );
}
