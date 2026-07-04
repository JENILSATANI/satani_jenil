'use client';

import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import Image from 'next/image';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    title: "Online Appointment System",
    tech: ["Node.js", "PostgreSQL", "React", "Stripe"],
    desc: "Appointment booking platform with staff management, payments, subscriptions, reminders, and customer notes.",
    image: "/project-1.jpg",
  },
  {
    title: "Question Board Platform",
    tech: ["Node.js", "MongoDB", "TypeScript", "React"],
    desc: "Learning platform supporting exams, question management, tutors, students, analytics, and reporting.",
    image: "/project-2.jpg",
  },
  {
    title: "Subscription Billing System",
    tech: ["Stripe", "Node.js", "Express"],
    desc: "Complete subscription lifecycle including upgrades, downgrades, invoices, webhooks, payment methods, and billing history.",
    image: "/project-3.jpg",
  },
  {
    title: "Notification Center",
    tech: ["Twilio", "Node.js", "Redis"],
    desc: "SMS notification platform supporting reminders, OTP verification, and scheduled messaging.",
    image: "/project-4.jpg",
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-primary tracking-tight">Featured Projects</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Tilt
                glareEnable={true}
                glareMaxOpacity={0.1}
                glareColor="#ffffff"
                glarePosition="all"
                glareBorderRadius="1.5rem"
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                scale={1.02}
                transitionSpeed={2500}
                className="h-full glass-card overflow-hidden group flex flex-col"
              >
                {/* Project Image Placeholder */}
                <div className="h-56 w-full bg-background relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-surface to-background z-0 group-hover:scale-105 transition-transform duration-700" />
                  <span className="text-secondary/50 font-display text-xl font-bold z-10 tracking-widest uppercase">
                    {project.title}
                  </span>
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                    <button className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white hover:scale-110 shadow-apple transition-transform">
                      <FiExternalLink size={20} />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-surface border border-secondary/20 flex items-center justify-center text-secondary hover:text-primary hover:scale-110 shadow-apple transition-transform">
                      <FiGithub size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-secondary mb-8 flex-grow leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs font-semibold text-secondary bg-background border border-secondary/20 px-3 py-1.5 rounded-full shadow-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
