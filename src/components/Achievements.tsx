import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { Trophy, Award, Zap } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 flex items-center gap-4">
          <Trophy className="text-cyan-400" size={32} />
          Achievements & Impact
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resumeData.achievements.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="group relative bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8 overflow-hidden hover:border-cyan-500/30 transition-colors"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap size={64} className="text-cyan-400" />
            </div>
            
            <div className="relative z-10">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
                {achievement.item}
              </div>
              <p className="text-lg text-slate-300 leading-relaxed">
                {achievement.context}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Skills Summary Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="md:col-span-2 bg-gradient-to-br from-slate-900/80 to-slate-950 border border-slate-800/50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Award className="text-cyan-400" size={24} />
            Core Expertise
          </h3>
          <div className="flex flex-wrap gap-3">
            {resumeData.skills.map(group => group.skills).flat().map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full text-sm font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
