'use client';

import { motion } from 'framer-motion';
import { TagCloud } from '@frank-mayer/react-tag-cloud';

const techStack = [
  "Node.js", "TypeScript", "React", "Next.js", 
  "MongoDB", "PostgreSQL", "Docker", "AWS", 
  "Git", "Stripe", "Redis", "Express.js", "Tailwind CSS"
];

export default function TechStackSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-background border-y border-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-secondary tracking-widest uppercase mb-2">Technologies</p>
          <h2 className="text-3xl font-display font-extrabold text-primary tracking-tight">Tech Stack & Tools</h2>
        </div>

        <div className="flex justify-center items-center max-w-5xl mx-auto h-[400px] md:h-[500px]">
          <TagCloud
            className="text-primary font-bold text-lg md:text-xl cursor-pointer"
            options={(w: Window & typeof globalThis) => ({
                radius: Math.min(600, w.innerWidth, w.innerHeight) / 2.5,
                maxSpeed: "fast",
                initSpeed: "normal",
                keep: true,
            })}
          >
            {techStack}
          </TagCloud>
        </div>
      </div>
    </section>
  );
}
