'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSettings, FiX } from 'react-icons/fi';
import { useTheme } from '@/context/ThemeContext';

const themes = [
  { id: 'theme-v1', name: 'V1: Dark Glass' },
  { id: 'theme-v2', name: 'V2: Cyberpunk' },
  { id: 'theme-v3', name: 'V3: Apple Minimal' },
  { id: 'theme-v4', name: 'V4: Neumorphism' },
] as const;

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 mb-2 p-4 glass-card shadow-apple-xl w-64 origin-bottom-right"
          >
            <h3 className="text-sm font-bold text-primary mb-3 uppercase tracking-wider">Select Version</h3>
            <div className="space-y-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                    theme === t.id
                      ? 'bg-accent text-white shadow-apple'
                      : 'bg-surface hover:bg-surface-hover text-secondary hover:text-primary'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center shadow-apple-xl border-4 border-background"
      >
        {isOpen ? <FiX size={24} /> : <FiSettings size={24} />}
      </motion.button>
    </div>
  );
}
