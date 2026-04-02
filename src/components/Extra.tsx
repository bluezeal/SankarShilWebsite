import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { BookOpen, FileText } from 'lucide-react';

export const Extra: React.FC = () => {
  if (resumeData.extra.length === 0) return null;

  const publications = resumeData.extra.filter(item => item.startsWith('Publications:'));
  const patents = resumeData.extra.filter(item => item.startsWith('Patents:'));
  const others = resumeData.extra.filter(item => !item.startsWith('Publications:') && !item.startsWith('Patents:'));

  return (
    <section id="extra" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 flex items-center gap-4">
          <BookOpen className="text-cyan-400" size={32} />
          Publications & Patents
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {publications.length > 0 && (
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-200 mb-6 flex items-center gap-3">
              <FileText className="text-cyan-400" size={24} />
              Publications
            </h3>
            <ul className="space-y-4">
              {publications.map((pub, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-3 text-slate-300 leading-relaxed"
                >
                  <span className="text-cyan-400 mt-1.5">▹</span>
                  <span>{pub.replace('Publications: ', '')}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {patents.length > 0 && (
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-200 mb-6 flex items-center gap-3">
              <BookOpen className="text-blue-500" size={24} />
              Patents
            </h3>
            <ul className="space-y-4">
              {patents.map((pat, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-3 text-slate-300 leading-relaxed"
                >
                  <span className="text-blue-500 mt-1.5">▹</span>
                  <span>{pat.replace('Patents: ', '')}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
