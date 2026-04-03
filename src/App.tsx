/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Extra } from './components/Extra';
import { Navigation } from './components/Navigation';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5s splash screen
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 font-sans">
      <AnimatedBackground />
      <Analytics />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-8"
            >
              S.C.S
            </motion.div>
            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <Navigation onOpenContact={() => setIsContactOpen(true)} />
            <main className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
              <Hero />
              <Experience />
              <Achievements />
              <Education />
              <Extra />
            </main>
            <footer className="py-12 text-center text-slate-500 text-sm border-t border-slate-800/50 mt-24 flex flex-col items-center justify-center gap-4">
              <p className="flex items-center justify-center gap-2">
                © {new Date().getFullYear()} 
                <a href="https://bluezeal.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center group">
                  <img 
                    src="https://bluezeal.in/wp-content/uploads/2026/04/bluezeal_labs_micro.png" 
                    alt="BlueZeal Logo" 
                    className="h-5 w-auto group-hover:scale-110 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </a>
                All rights reserved.
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

