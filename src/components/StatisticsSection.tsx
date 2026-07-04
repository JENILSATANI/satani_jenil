'use client';

import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { label: 'Projects Completed', value: 50, suffix: '+' },
  { label: 'Years Experience', value: 3.5, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'APIs Developed', value: 100, suffix: '+' },
  { label: 'Happy Clients', value: 25, suffix: '+' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
    mass: 1
  });
  
  const display = useTransform(spring, (current) => {
    // Keep 1 decimal place if the original value is a float, else whole number
    return Number.isInteger(value) 
      ? Math.floor(current).toString() 
      : current.toFixed(1);
  });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      spring.set(value);
      setHasAnimated(true);
    }
  }, [isInView, spring, value, hasAnimated]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-display font-extrabold text-primary mb-2 block tracking-tight">
      <motion.span>{display}</motion.span>{suffix}
    </span>
  );
}

export default function StatisticsSection() {
  return (
    <section className="py-20 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="text-sm text-secondary uppercase tracking-wider font-semibold">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
