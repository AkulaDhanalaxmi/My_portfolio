import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { internships } = resumeData;

const colorMap = {
  cyan: {
    accent: 'text-cyan-400',
    border: 'border-cyan-500/20',
    bg: 'bg-cyan-500/8',
    line: 'bg-cyan-400',
    dot: 'bg-cyan-400 shadow-cyan-400/50',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  },
  violet: {
    accent: 'text-violet-400',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/8',
    line: 'bg-violet-400',
    dot: 'bg-violet-400 shadow-violet-400/50',
    badge: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  },
  pink: {
    accent: 'text-pink-400',
    border: 'border-pink-500/20',
    bg: 'bg-pink-500/8',
    line: 'bg-pink-400',
    dot: 'bg-pink-400 shadow-pink-400/50',
    badge: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-cyan-400 font-mono text-sm">05.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">Internship Experience</h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm">
            Internships across software development, frontend, web development and machine learning.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-violet-500/30 to-transparent hidden md:block" />

          <div className="space-y-8">
            {internships.map((intern, i) => {
              const colors = colorMap[intern.color];
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-start md:items-center gap-6`}
                >
                  {/* Content card */}
                  <div className={`w-full md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      className={`glass-card border ${colors.border} rounded-2xl p-6 transition-all duration-300 hover:border-opacity-40`}
                    >
                      {/* Type badge */}
                      <span className={`text-xs font-mono border px-2.5 py-1 rounded-lg ${colors.badge} inline-block mb-3`}>
                        {intern.type}
                      </span>

                      {/* Role & Company */}
                      <h3 className="font-display font-bold text-white text-base">{intern.role}</h3>
                      <div className={`font-semibold text-sm ${colors.accent} mt-0.5`}>{intern.company}</div>

                      {/* Period */}
                      <div className="flex items-center gap-1.5 mt-2 mb-4 text-slate-500 text-xs">
                        <Calendar size={11} />
                        <span className="font-mono">{intern.period}</span>
                        <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs">Active</span>
                      </div>

                      <p className="text-slate-500 text-xs mb-4 leading-relaxed">{intern.description}</p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        {intern.achievements.map((a, j) => (
                          <div key={j} className={`flex items-start gap-2 ${isLeft ? 'md:flex-row-reverse md:text-right' : ''}`}>
                            <CheckCircle2 size={12} className={`${colors.accent} flex-shrink-0 mt-0.5`} />
                            <span className="text-slate-400 text-xs leading-snug">{a}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                    <div className={`w-4 h-4 rounded-full border-2 border-[#060a14] ${colors.dot} shadow-lg z-10`} />
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block w-[calc(50%-2.5rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
