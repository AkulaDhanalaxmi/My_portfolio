import { motion } from 'framer-motion';
import { Code2, Layout, Server, Cloud, Brain, Cpu } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { skillGroups } = resumeData;

const iconMap = { Code2, Layout, Server, Cloud, Brain, Cpu };

const colorMap = {
  cyan: {
    bg: 'bg-cyan-500/8',
    border: 'border-cyan-500/15',
    text: 'text-cyan-400',
    tag: 'bg-cyan-500/8 border-cyan-500/15 text-cyan-300',
    glow: 'hover:border-cyan-500/30 hover:shadow-cyan-500/5',
  },
  violet: {
    bg: 'bg-violet-500/8',
    border: 'border-violet-500/15',
    text: 'text-violet-400',
    tag: 'bg-violet-500/8 border-violet-500/15 text-violet-300',
    glow: 'hover:border-violet-500/30 hover:shadow-violet-500/5',
  },
  pink: {
    bg: 'bg-pink-500/8',
    border: 'border-pink-500/15',
    text: 'text-pink-400',
    tag: 'bg-pink-500/8 border-pink-500/15 text-pink-300',
    glow: 'hover:border-pink-500/30 hover:shadow-pink-500/5',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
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
            <span className="text-cyan-400 font-mono text-sm">02.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">Technical Skills</h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm">
            A multi-layered stack spanning frontend, backend, cloud, and machine learning — built for end-to-end engineering.
          </p>
        </motion.div>

        {/* Skill cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.icon];
            const colors = colorMap[group.color];

            return (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className={`glass-card rounded-2xl p-6 border transition-all duration-300 ${colors.glow} hover:shadow-lg`}
              >
                {/* Icon + label */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl ${colors.bg} border ${colors.border}`}>
                    {Icon && <Icon size={16} className={colors.text} />}
                  </div>
                  <span className={`font-display font-semibold text-sm ${colors.text}`}>
                    {group.label}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className={`inline-block px-3 py-1.5 rounded-lg text-xs font-mono border ${colors.tag} cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Proficiency legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-mono"
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-400" />
            <span>Languages & Core</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-violet-400" />
            <span>Frontend & ML</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-400" />
            <span>Backend & Systems</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
