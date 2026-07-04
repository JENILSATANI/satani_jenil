'use client';

import { motion } from 'framer-motion';

const skills = [
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'TypeScript', 'NestJS', 'REST API', 'GraphQL']
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS']
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis']
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Nginx', 'Linux', 'GitHub Actions']
  },
  {
    category: 'Tools',
    items: ['Git', 'Postman', 'Swagger', 'VS Code', 'Figma']
  },
  {
    category: 'Payment & Auth',
    items: ['Stripe', 'Razorpay', 'JWT', 'OAuth', 'Firebase Auth']
  }
];

export default function SkillsSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 relative bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-extrabold mb-4 text-primary tracking-tight">Technical Skills</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skills.map((skillGroup, index) => (
            <motion.div key={index} variants={item} className="glass-card p-6">
              <h3 className="text-xl font-bold text-primary mb-6 font-display">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-1.5 text-sm bg-background border border-secondary/20 rounded-full text-secondary hover:bg-accent hover:text-white hover:border-accent transition-colors cursor-default font-medium shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
