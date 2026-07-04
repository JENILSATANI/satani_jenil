'use client';

import { motion } from 'framer-motion';
import { FiMessageSquare } from 'react-icons/fi';
import Image from 'next/image';

const testimonials = [
  {
    name: "Alex Johnson",
    role: "CTO, TechFlow",
    text: "Jenil's expertise in backend architecture completely transformed our platform. The APIs are now lightning fast, and we handle 10x the traffic without any issues.",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Sarah Williams",
    role: "Product Manager, SaaS Corp",
    text: "Working with Jenil was a breeze. He took our vague requirements and built a comprehensive subscription billing system that works flawlessly.",
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Michael Chen",
    role: "Founder, LearnHub",
    text: "The Question Board Platform Jenil built for us exceeded all expectations. His attention to detail and clean code practices are truly remarkable.",
    avatar: "https://i.pravatar.cc/150?img=12"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-primary tracking-tight">Client Testimonials</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 relative flex flex-col"
            >
              <div className="absolute top-6 right-6 text-secondary/10">
                <FiMessageSquare size={64} />
              </div>
              <p className="text-secondary italic mb-8 relative z-10 flex-grow text-lg leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto relative z-10">
                <div className="w-14 h-14 rounded-full overflow-hidden relative shadow-sm border border-secondary/20">
                  <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <h4 className="text-primary font-bold">{testimonial.name}</h4>
                  <p className="text-secondary text-sm font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
