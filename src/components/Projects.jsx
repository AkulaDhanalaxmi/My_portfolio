import { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const filters = ['All Projects', 'Machine Learning', 'Full Stack', 'AI', 'Hackathon'];
const groups = [
  ['Machine Learning & AI', (p) => p.cats.includes('Machine Learning')],
  ['Full Stack Development', (p) => p.cats.includes('Full Stack')],
  ['Hackathon, Innovation & More', (p) => !p.cats.includes('Machine Learning') && !p.cats.includes('Full Stack')],
];

function Card({ p }) {
  return (
    <article className="glass-card rounded-2xl p-6 flex flex-col">
      <div className="flex justify-between items-start gap-3 mb-3">
        <h4 className="font-display font-bold text-white text-lg">{p.title}</h4>
        {p.live && <span className="text-xs px-2 py-0.5 rounded border border-emerald-500/40 text-emerald-400">Live</span>}
      </div>
      <p className="text-slate-300 text-sm mb-3">{p.description}</p>
      <p className="text-slate-500 text-sm mb-3">Problem: {p.problem}</p>
      <ul className="list-disc pl-4 text-slate-400 text-sm mb-4 space-y-1">
        {p.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
        {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>
      <div className="flex gap-3">
        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline"><Github size={14} /> GitHub</a>}
        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary"><ExternalLink size={14} /> Live Demo</a>}
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(filters[0]);
  const shown = resumeData.projects.filter((p) => filter === filters[0] || p.cats.includes(filter));

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="section-heading text-white mb-6">Projects</h2>
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`px-4 py-2 rounded-lg text-sm border ${filter === f ? 'border-cyan-400 text-cyan-300' : 'border-slate-700 text-slate-400'}`}>
              {f}
            </button>
          ))}
        </div>
        {groups.map(([title, match]) => {
          const list = shown.filter(match);
          return list.length > 0 && (
            <div key={title} className="mb-12">
              <h3 className="font-display text-xl text-white mb-4">{title}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {list.map((p) => <Card key={p.title} p={p} />)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
