import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { resumeData } from '../data';
import { Briefcase, ChevronDown, Calendar, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

export const Experience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 flex items-center gap-4">
          <Briefcase className="text-cyan-400" size={32} />
          Experience
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
      </motion.div>

      <div className="relative border-l border-slate-800/50 ml-4 md:ml-8 pl-8 md:pl-12 space-y-8">
        {resumeData.experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] md:-left-[57px] top-6 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />

            <div 
              className={cn(
                "bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-700/50 cursor-pointer",
                expandedIndex === index ? "ring-1 ring-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.05)]" : ""
              )}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-100 mb-1">{exp.role}</h3>
                  <div className="text-lg text-cyan-400 font-medium mb-3">{exp.company}</div>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1.5"><Calendar size={16} /> {exp.dates}</span>
                    {exp.location && <span className="flex items-center gap-1.5"><MapPin size={16} /> {exp.location}</span>}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <motion.div
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>
              </div>

              <AnimatePresence>
                {expandedIndex === index && exp.bullets.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 md:px-8 pb-8 pt-2 border-t border-slate-800/30">
                      <ul className="space-y-3">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-3 text-slate-300 leading-relaxed">
                            <span className="text-cyan-400 mt-1.5">▹</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
