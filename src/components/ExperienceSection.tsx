'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "Tech Company (Confidential)",
    period: "2022 - Present",
    description: [
      "Architected and developed large SaaS platforms and multi-tenant systems from the ground up.",
      "Built an online appointment booking system with staff management, reminders, and customer notes.",
      "Implemented complex subscription billing systems using Stripe, handling upgrades, downgrades, and webhooks.",
      "Developed SMS notification platforms with Twilio for reminders, OTP verification, and scheduled messaging.",
      "Designed and optimized real-time features, dashboards, and authentication systems (JWT, OAuth)."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Previous Company",
    period: "2020 - 2022",
    description: [
      "Migrated legacy REST APIs to robust GraphQL endpoints, improving data fetching efficiency by 40%.",
      "Collaborated with cross-functional teams to design UI components and improve overall accessibility.",
      "Optimized MongoDB queries and implemented Redis caching layer, reducing API latency significantly.",
      "Managed CI/CD pipelines using GitHub Actions and Docker, ensuring smooth deployment to AWS."
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative bg-surface">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-primary tracking-tight">Experience</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="relative border-l-2 border-secondary/20 ml-3 md:ml-0 md:pl-0 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 md:gap-8 items-start">
                <div className="md:col-span-1 md:text-right mb-2 md:mb-0 relative">
                  {/* Timeline dot */}
                  <div className="absolute left-[-39px] md:left-auto md:-right-[23px] top-1.5 w-4 h-4 rounded-full bg-surface border-4 border-secondary/50 z-10 hidden md:block" />
                  <div className="absolute -left-[39px] top-1.5 w-4 h-4 rounded-full bg-surface border-4 border-secondary/50 z-10 md:hidden" />
                  
                  <span className="text-secondary font-semibold">{exp.period}</span>
                </div>
                
                <div className="md:col-span-4 glass-card p-6 md:ml-4">
                  <h3 className="text-2xl font-bold text-primary mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-secondary font-medium mb-4">{exp.company}</h4>
                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-secondary flex items-start leading-relaxed">
                        <span className="text-accent mr-2 mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
