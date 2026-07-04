import Link from 'next/link';
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-secondary/20 py-8 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="text-center md:text-left">
            <h3 className="text-xl font-display font-bold text-primary mb-2">Jenil Satani</h3>
            <p className="text-sm text-secondary">
              Senior Full Stack Developer
            </p>
          </div>

          <div className="flex items-center space-x-6 text-secondary">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <span className="sr-only">GitHub</span>
              <FiGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FiLinkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <span className="sr-only">Twitter</span>
              <FiTwitter size={20} />
            </a>
            <a href="mailto:contact@jenilsatani.com" className="hover:text-primary transition-colors">
              <span className="sr-only">Email</span>
              <FiMail size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-secondary/10 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary/80">
          <p>© {currentYear} All Rights Reserved.</p>
          <p>
            Built with React, Next.js, Tailwind CSS, and Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
