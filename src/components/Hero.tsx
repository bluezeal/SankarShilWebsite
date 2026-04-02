import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { ArrowRight, Download } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-20 pb-12" id="hero">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-4xl"
      >
        <h2 className="text-cyan-400 font-medium tracking-wide uppercase mb-4 text-sm md:text-base">
          {resumeData.basics.title}
        </h2>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-slate-100">
          {resumeData.basics.name.split(' ')[0]} <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            {resumeData.basics.name.split(' ').slice(1).join(' ')}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl">
          {resumeData.basics.summary.split('. ')[0]}. {resumeData.basics.summary.split('. ')[1]}.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#experience"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-full transition-all hover:scale-105 active:scale-95"
          >
            View Experience <ArrowRight size={18} />
          </a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-slate-200 font-semibold rounded-full border border-slate-700 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm"
          >
            Download Resume <Download size={18} />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
