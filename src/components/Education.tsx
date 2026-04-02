import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { GraduationCap, Calendar } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 flex items-center gap-4">
          <GraduationCap className="text-cyan-400" size={32} />
          Education & Certifications
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-200 mb-6">Academic Background</h3>
          {resumeData.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6 hover:border-slate-700/50 transition-colors"
            >
              <h4 className="text-xl font-bold text-slate-100 mb-2">{edu.degree}</h4>
              <div className="text-cyan-400 font-medium mb-3">{edu.institution}</div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar size={16} />
                {edu.dates}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-200 mb-6">Certifications & Awards</h3>
          
          {resumeData.certifications.map((cert, index) => (
            <motion.div
              key={`cert-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6 flex items-start gap-4"
            >
              <div className="mt-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              <p className="text-slate-300 leading-relaxed">{cert}</p>
            </motion.div>
          ))}

          {resumeData.awards.map((award, index) => (
            <motion.div
              key={`award-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (resumeData.certifications.length + index) * 0.1 }}
              className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6 flex items-start gap-4"
            >
              <div className="mt-1 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
              <p className="text-slate-300 leading-relaxed">{award}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
