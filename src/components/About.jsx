import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Mail, Phone, Github, Linkedin } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { personal, education } = resumeData;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' }
  })
};

export default function About() {
  const edu = education[0];

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-cyan-400 font-mono text-sm">01.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Bio col */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-slate-300 leading-relaxed text-base">
              {personal.bio}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                { label: 'Location', value: personal.location, icon: MapPin, color: 'text-cyan-400' },
                { label: 'Email', value: personal.email, icon: Mail, color: 'text-violet-400' },
                { label: 'Phone', value: personal.phone, icon: Phone, color: 'text-pink-400' },
                { label: 'Status', value: 'Open to opportunities', icon: GraduationCap, color: 'text-emerald-400' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon size={14} className={`${item.color} mt-0.5 flex-shrink-0`} />
                  <div>
                    <div className="text-xs text-slate-500 font-mono uppercase tracking-wider">{item.label}</div>
                    <div className="text-slate-200 text-sm mt-0.5">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1e2d45] text-slate-400 hover:text-white hover:border-cyan-500/40 transition-all text-sm">
                <Github size={15} /> GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1e2d45] text-slate-400 hover:text-white hover:border-violet-500/40 transition-all text-sm">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Education card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={2}
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-2xl p-6 glow-violet">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20">
                  <GraduationCap size={18} className="text-violet-400" />
                </div>
                <span className="text-slate-400 text-sm font-medium">Education</span>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-display font-semibold text-white text-base leading-snug">
                    {edu.degree}
                  </h3>
                  <div className="text-cyan-400 font-medium text-sm mt-1">{edu.institution}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-slate-500 text-xs">{edu.location}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-500 text-xs">{edu.period}</span>
                  </div>
                </div>

                {/* CGPA */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                  <span className="text-slate-400 text-xs font-mono">CGPA</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-xl text-emerald-400">{edu.cgpa.split(' ')[0]}</span>
                    <span className="text-slate-500 text-sm">/ 10</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2 pt-1">
                  {edu.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 text-xs mt-0.5 font-mono">→</span>
                      <span className="text-slate-400 text-xs leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
