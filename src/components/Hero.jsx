import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, MapPin, Mail, ArrowDown, ExternalLink } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { personal } = resumeData;

export default function Hero() {
  const scrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-cyan-500/3 to-transparent rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 py-32">
        <div className="flex flex-col items-start gap-6">

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5"
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-xs font-mono font-medium tracking-wider">
              OPEN TO OPPORTUNITIES
            </span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight">
              {personal.name.split(' ')[0]}{' '}
              <span className="text-gradient block md:inline">
                {personal.name.split(' ')[1]}
              </span>
            </h1>
          </motion.div>

          {/* Role typing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-display font-light text-slate-400"
          >
            {personal.title} | {personal.subtitle}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed"
          >
            {personal.tagline}
          </motion.p>

          {/* Meta info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-4 text-xs font-mono text-slate-500"
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-cyan-500" />
              {personal.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={12} className="text-violet-400" />
              {personal.email}
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-primary">
              View My Work
              <ExternalLink size={14} />
            </a>
            <a href="/resume.pdf" download="Akula_Dhanalaxmi_Resume.pdf" className="btn-outline">Download Resume</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-outline">
              Get In Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-4 pt-2"
          >
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-[#1e2d45] text-slate-400 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all"
            >
              <Github size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-[#1e2d45] text-slate-400 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/5 transition-all"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={personal.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-[#1e2d45] text-slate-400 hover:text-white hover:border-orange-500/40 hover:bg-orange-500/5 transition-all"
            >
              <Code2 size={18} />
            </a>
            <span className="text-slate-600 text-xs font-mono ml-2">// find me on</span>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '9.7', label: 'CGPA', suffix: '/10' },
            { value: '350+', label: 'LeetCode', suffix: '' },
            { value: '4', label: 'Internships', suffix: '' },
            { value: '6', label: 'Certifications', suffix: '' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 + i * 0.07 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <div className="font-display font-bold text-2xl text-white">
                {stat.value}
                <span className="text-cyan-400 text-base">{stat.suffix}</span>
              </div>
              <div className="text-slate-500 text-xs font-mono mt-1 tracking-wider uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-cyan-400 transition-colors"
      >
        <span className="text-xs font-mono tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
