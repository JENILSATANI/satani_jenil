'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiDownload } from 'react-icons/fi';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import MagneticEffect from './MagneticEffect';

import { useTheme } from '@/context/ThemeContext';

export default function HeroSection() {
  const { theme } = useTheme();
  const { scrollY } = useScroll();
  
  // Parallax effects
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const imageY = useTransform(scrollY, [0, 500], [0, -50]);
  const fadeOut = useTransform(scrollY, [0, 300], [1, 0]);

  const getHeroImage = () => {
    switch (theme) {
      case 'theme-v1': return '/hero-illustration.jpg';
      case 'theme-v2': return '/cyberpunk-hero.png';
      case 'theme-v3': return '/minimalist-hero.png';
      case 'theme-v4': return '/neumorphism-hero.png';
      default: return '/minimalist-hero.png';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as any },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background to-surface z-0 opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full mix-blend-multiply filter blur-[100px] animate-blob z-0 opacity-50" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-2000 z-0 opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 mt-10">
          
          <motion.div 
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ y: textY, opacity: fadeOut }}
          >
            <motion.div variants={itemVariants} className="inline-block mb-6 px-4 py-1.5 rounded-full bg-surface border border-secondary/20 text-secondary text-sm font-medium">
              Available for new opportunities
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-display font-extrabold mb-6 tracking-tight text-primary h-auto"
            >
              Hi, I'm <br className="hidden lg:block" />
              <span className="text-primary">Jenil Satani.</span>
            </motion.h1>
            
            <motion.div 
              variants={itemVariants}
              className="text-xl md:text-2xl font-medium text-secondary mb-6 h-8"
            >
              <TypeAnimation
                sequence={[
                  'Senior Full Stack Developer',
                  2000,
                  'Backend Architect',
                  2000,
                  'API Specialist',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="text-secondary text-lg max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-normal"
            >
              I build scalable backend systems, secure APIs, real-time applications, and modern web platforms with a strong focus on performance, clean architecture, and user experience.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <MagneticEffect>
                <a href="#projects" className="px-8 py-3.5 rounded-full bg-accent hover:opacity-90 text-white font-medium transition-all shadow-apple">
                  View Projects
                </a>
              </MagneticEffect>
              <MagneticEffect>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 rounded-full bg-surface hover:bg-surface-hover text-primary font-medium transition-all flex items-center gap-2 shadow-apple border border-secondary/20">
                  <FiDownload /> Resume
                </a>
              </MagneticEffect>
              <MagneticEffect>
                <a href="#contact" className="px-8 py-3.5 rounded-full border border-secondary/50 hover:border-primary text-secondary hover:text-primary bg-transparent font-medium transition-all">
                  Contact Me
                </a>
              </MagneticEffect>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              <SocialLink href="https://github.com" icon={<FiGithub size={22} />} />
              <SocialLink href="https://linkedin.com" icon={<FiLinkedin size={22} />} />
              <SocialLink href="https://twitter.com" icon={<FiTwitter size={22} />} />
              <SocialLink href="mailto:contact@jenilsatani.com" icon={<FiMail size={22} />} />
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full max-w-lg lg:max-w-none relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            style={{ y: imageY }}
          >
            {/* Minimalist Illustration */}
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-surface shadow-apple-xl p-4 border border-secondary/20">
              <div className="w-full h-full rounded-[2.5rem] bg-background relative overflow-hidden flex items-center justify-center group">
                <Image 
                  src={getHeroImage()} 
                  alt="Hero Image"
                  fill
                  className="object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-surface/80 backdrop-blur-md px-6 py-3 rounded-full border border-secondary/20 text-primary text-sm font-semibold shadow-apple"
            >
              Node.js
            </motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-surface/80 backdrop-blur-md px-6 py-3 rounded-full border border-secondary/20 text-primary text-sm font-semibold shadow-apple"
            >
              TypeScript
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-surface border border-secondary/20 flex items-center justify-center text-secondary hover:text-primary hover:border-secondary hover:shadow-apple transition-all"
    >
      {icon}
    </a>
  );
}
