import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Terminal, Heart } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { personal } = resumeData;

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-[#1e2d45] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
              <Terminal size={12} className="text-[#060a14]" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-white text-sm">
              AD<span className="text-cyan-400">.</span>dev
            </span>
          </motion.button>

          {/* Credit */}
          <p className="text-slate-600 text-xs font-mono text-center">
            Built with React + Vite + Tailwind + Framer Motion<br />
            <span className="text-slate-700">© 2026 Akula Dhanalaxmi. All rights reserved.</span>
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: personal.github },
              { icon: Linkedin, href: personal.linkedin },
              { icon: Code2, href: personal.leetcode },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-600 hover:text-slate-400 border border-transparent hover:border-[#1e2d45] transition-all"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
