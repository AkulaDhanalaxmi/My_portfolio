import { motion } from 'framer-motion';
import { Trophy, GitBranch, Award, Star, Briefcase, Layers } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { achievements } = resumeData;

const iconMap = { Trophy, GitBranch, Award, Star, Briefcase, Layers };

const colorMap = {
  cyan: {
    accent: 'text-cyan-400',
    border: 'border-cyan-500/15',
    bg: 'bg-cyan-500/8',
    metric: 'text-cyan-400',
    glow: 'hover:border-cyan-500/30',
  },
  violet: {
    accent: 'text-violet-400',
    border: 'border-violet-500/15',
    bg: 'bg-violet-500/8',
    metric: 'text-violet-400',
    glow: 'hover:border-violet-500/30',
  },
  pink: {
    accent: 'text-pink-400',
    border: 'border-pink-500/15',
    bg: 'bg-pink-500/8',
    metric: 'text-pink-400',
    glow: 'hover:border-pink-500/30',
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-950/5 to-transparent pointer-events-none" />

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
            <span className="text-cyan-400 font-mono text-sm">06.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">Achievements</h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm">
            Milestones across competitive programming, academics, open source, and professional development.
          </p>
        </motion.div>

        {/* Achievement cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, i) => {
            const colors = colorMap[item.color];
            const Icon = iconMap[item.icon];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className={`glass-card border ${colors.border} rounded-2xl p-6 transition-all duration-300 ${colors.glow} hover:shadow-lg group`}
              >
                {/* Icon + metric */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2.5 rounded-xl ${colors.bg} border ${colors.border}`}>
                    {Icon && <Icon size={18} className={colors.accent} />}
                  </div>
                  <div className="text-right">
                    <div className={`font-display font-bold text-2xl ${colors.metric}`}>
                      {item.metric}
                    </div>
                    <div className="text-slate-600 text-xs font-mono">{item.label}</div>
                  </div>
                </div>

                <h3 className="font-display font-semibold text-white text-sm mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
