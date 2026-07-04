'use client';

import { motion } from 'framer-motion';
import { FiLayout, FiServer, FiDatabase, FiCloud, FiActivity, FiLayers } from 'react-icons/fi';

const services = [
  {
    icon: <FiLayers size={32} />,
    title: 'Full Stack Development',
    desc: 'End-to-end development of web applications using modern frameworks like React, Next.js, and Node.js.'
  },
  {
    icon: <FiServer size={32} />,
    title: 'Backend Development',
    desc: 'Building robust, scalable, and secure backend systems and microservices.'
  },
  {
    icon: <FiLayout size={32} />,
    title: 'API Development',
    desc: 'Designing and implementing RESTful and GraphQL APIs for web and mobile clients.'
  },
  {
    icon: <FiDatabase size={32} />,
    title: 'Database Design',
    desc: 'Schema design, optimization, and management for SQL and NoSQL databases.'
  },
  {
    icon: <FiCloud size={32} />,
    title: 'Cloud Deployment',
    desc: 'Setting up CI/CD pipelines and deploying applications on AWS and other cloud providers.'
  },
  {
    icon: <FiActivity size={32} />,
    title: 'Performance Optimization',
    desc: 'Identifying bottlenecks and improving application speed, efficiency, and scalability.'
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative bg-surface">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-primary tracking-tight">Services</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-background border border-secondary/20 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
              <p className="text-secondary leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
