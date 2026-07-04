'use client';

import { motion } from 'framer-motion';
import { FiServer, FiDatabase, FiCpu, FiCloud } from 'react-icons/fi';

const highlights = [
  {
    icon: <FiServer size={24} />,
    title: 'Backend Architecture',
    desc: 'Designing scalable and resilient microservices and RESTful APIs.',
  },
  {
    icon: <FiDatabase size={24} />,
    title: 'Database Design',
    desc: 'Optimizing schemas and queries for MongoDB, PostgreSQL, and Redis.',
  },
  {
    icon: <FiCpu size={24} />,
    title: 'Performance Optimization',
    desc: 'Ensuring fast load times and handling high concurrent traffic.',
  },
  {
    icon: <FiCloud size={24} />,
    title: 'Cloud & DevOps',
    desc: 'Automating deployments and managing infrastructure on AWS.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-gray-900 tracking-tight">About Me</h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-6 text-secondary text-lg leading-relaxed font-normal"
          >
            <p>
              Hello! I'm Jenil Satani, a <span className="text-primary font-semibold">Senior Full Stack Developer</span> specializing in crafting robust, scalable backend systems and dynamic full-stack applications.
            </p>
            <p>
              Over the past 3.5+ years, I have architected large-scale SaaS platforms, multi-tenant systems, and complex real-time applications. My expertise lies in solving complex engineering challenges, from designing efficient database schemas to implementing secure payment gateways like Stripe and Razorpay.
            </p>
            <p>
              I believe in clean code, thoughtful architecture, and user-centric design. Whether it's optimizing a slow SQL query or creating a seamless frontend experience, I am passionate about delivering premium software solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 flex flex-col items-start gap-4"
              >
                <div className="p-3 rounded-2xl bg-background text-primary border border-secondary/20">
                  {item.icon}
                </div>
                <h3 className="text-primary font-semibold text-lg">{item.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
