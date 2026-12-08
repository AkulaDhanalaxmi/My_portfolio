import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Code2, Send, CheckCircle } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { personal } = resumeData;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate a brief delay then open mailto
    setTimeout(() => {
      const mailtoLink = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
        `Hi Dhanalaxmi,\n\nMy name is ${form.name}.\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
      )}`;
      window.location.href = mailtoLink;
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }, 600);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, color: 'text-cyan-400' },
    { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}`, color: 'text-violet-400' },
    { icon: MapPin, label: 'Location', value: personal.location, href: null, color: 'text-pink-400' },
  ];

  const socials = [
    { icon: Github, label: 'GitHub', href: personal.github, color: 'hover:text-white hover:border-slate-500' },
    { icon: Linkedin, label: 'LinkedIn', href: personal.linkedin, color: 'hover:text-blue-400 hover:border-blue-500/40' },
    { icon: Code2, label: 'LeetCode', href: personal.leetcode, color: 'hover:text-orange-400 hover:border-orange-500/40' },
  ];

  return (
    <section id="contact" className="py-24 relative">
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
            <span className="text-cyan-400 font-mono text-sm">08.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">Get In Touch</h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm">
            Open to internship extensions, full-time roles, and collaboration on impactful projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left col — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">Let's build something great.</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Whether you have a project in mind, a role to discuss, or just want to connect — my inbox is always open.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon size={16} className={`${item.color} mt-0.5 flex-shrink-0`} />
                  <div>
                    <div className="text-slate-600 text-xs font-mono uppercase tracking-wider">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-slate-300 text-sm hover:text-white transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-slate-300 text-sm">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <div className="text-slate-600 text-xs font-mono uppercase tracking-wider mb-3">Find me on</div>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    className={`p-3 rounded-xl border border-[#1e2d45] text-slate-500 transition-all ${s.color}`}
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card border border-emerald-500/15 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-mono font-medium">AVAILABLE FOR HIRE</span>
              </div>
              <p className="text-slate-400 text-xs">
                Currently seeking full-stack developer internships and new graduate opportunities. Response time: within 24 hours.
              </p>
            </div>
          </motion.div>

          {/* Right col — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card border border-[#1e2d45] rounded-2xl p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {['name', 'email'].map((field) => (
                  <div key={field}>
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                      {field} {field === 'name' || field === 'email' ? '*' : ''}
                    </label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      name={field}
                      required={field === 'name' || field === 'email'}
                      value={form[field]}
                      onChange={handleChange}
                      placeholder={field === 'name' ? 'Your name' : 'your@email.com'}
                      className="w-full px-4 py-3 bg-[#060a14] border border-[#1e2d45] rounded-xl text-white text-sm placeholder-slate-700 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Internship opportunity at Company"
                  className="w-full px-4 py-3 bg-[#060a14] border border-[#1e2d45] rounded-xl text-white text-sm placeholder-slate-700 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Message *</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or what you'd like to discuss..."
                  className="w-full px-4 py-3 bg-[#060a14] border border-[#1e2d45] rounded-xl text-white text-sm placeholder-slate-700 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || submitted}
                className="w-full btn-primary justify-center py-3 text-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                ) : loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-slate-700 text-xs text-center font-mono">
                // Opens your email client with a pre-filled message
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
