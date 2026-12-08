import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { certifications } = resumeData;

const colorMap = {
  cyan: {
    accent: 'text-cyan-400',
    border: 'border-cyan-500/15',
    bg: 'bg-cyan-500/8',
    badge: 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20',
    glow: 'hover:border-cyan-500/30 hover:shadow-cyan-500/10',
  },
  violet: {
    accent: 'text-violet-400',
    border: 'border-violet-500/15',
    bg: 'bg-violet-500/8',
    badge: 'bg-violet-500/10 text-violet-300 border border-violet-500/20',
    glow: 'hover:border-violet-500/30 hover:shadow-violet-500/10',
  },
  pink: {
    accent: 'text-pink-400',
    border: 'border-pink-500/15',
    bg: 'bg-pink-500/8',
    badge: 'bg-pink-500/10 text-pink-300 border border-pink-500/20',
    glow: 'hover:border-pink-500/30 hover:shadow-pink-500/10',
  },
};

const issuerLogos = {
  'Amazon Web Services': 'AWS',
  'Microsoft': 'MS',
  'Cisco': 'CSC',
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none" />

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
            <span className="text-cyan-400 font-mono text-sm">04.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">Certifications</h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm">
            6 industry certifications completed within the first two years of B.Tech — spanning cloud, AI, and networking.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          {[
            { value: '4', label: 'AWS Certifications', color: 'text-cyan-400' },
            { value: '1', label: 'Microsoft Azure', color: 'text-violet-400' },
            { value: '1', label: 'Cisco CCNA', color: 'text-pink-400' },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-4 text-center border border-[#1e2d45]">
              <div className={`font-display font-bold text-3xl ${s.color}`}>{s.value}</div>
              <div className="text-slate-500 text-xs font-mono mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Cert cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => {
            const colors = colorMap[cert.color];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className={`glass-card border ${colors.border} rounded-xl p-5 flex items-start gap-4 group transition-all duration-300 ${colors.glow} hover:shadow-lg`}
              >
                {/* Icon */}
                <div className={`p-3 rounded-xl ${colors.bg} border ${colors.border} flex-shrink-0`}>
                  <ShieldCheck size={18} className={colors.accent} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white text-sm leading-snug group-hover:text-white/90">
                    {cert.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded ${colors.badge}`}>
                      {cert.badge}
                    </span>
                    <span className="text-slate-600 text-xs">{cert.issuer}</span>
                  </div>
                </div>

                {/* Credential link */}
                <a
                  href={cert.credentialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Credential — update link in resumeData.js"
                  className="flex-shrink-0 p-1.5 rounded-lg text-slate-600 hover:text-slate-400 transition-colors"
                >
                  <ExternalLink size={14} />
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-slate-700 text-xs font-mono mt-6"
        >
          // Update credential links in src/data/resumeData.js
        </motion.p>
      </div>
    </section>
  );
}
