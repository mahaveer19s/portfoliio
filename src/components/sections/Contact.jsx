import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend, FiCheck } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 1500);
  };

  const contactDetails = [
    { icon: <FiMail />, label: 'Email', value: data.personal.email, href: `mailto:${data.personal.email}`, color: '#EA4335' },
    { icon: <FiPhone />, label: 'Phone', value: data.personal.phone, href: `tel:${data.personal.phone}`, color: '#25D366' },
    { icon: <FiMapPin />, label: 'Location', value: data.personal.location, href: '#', color: '#FF6C37' },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/mahaveersuthar', href: data.personal.linkedin, color: '#0A66C2' },
    { icon: <FiGithub />, label: 'GitHub', value: 'github.com/mahaveersuthar', href: data.personal.github, color: '#fff' },
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          label="Contact"
          title="Let's Work Together"
          subtitle="Open to new opportunities, collaborations, and interesting conversations. Let's connect!"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 mb-6">
              <h3 className="text-xl font-heading font-bold text-white mb-2">Get in Touch</h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                Whether you have an exciting opportunity, a project to collaborate on, or just want to connect —
                I'm always happy to hear from you. I typically respond within 24 hours.
              </p>

              <div className="space-y-4">
                {contactDetails.map((c, i) => (
                  <motion.a
                    key={i}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0
                      group-hover:scale-110 transition-transform"
                      style={{ background: `${c.color}18`, border: `1px solid ${c.color}30`, color: c.color }}>
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">{c.label}</p>
                      <p className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors">{c.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="glass-card p-6" style={{ borderColor: 'rgba(16,185,129,0.2)' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 font-semibold text-sm">Available for Opportunities</span>
              </div>
              <p className="text-gray-400 text-sm">
                Currently open to full-time roles, contract positions, and freelance projects.
                Response time: within 24 hours.
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8">
              <h3 className="text-xl font-heading font-bold text-white mb-6">Send a Message</h3>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {[
                  { name: 'name', label: 'Your Name', placeholder: 'John Doe', type: 'text' },
                  { name: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' },
                ].map(f => (
                  <div key={f.name}>
                    <label className="text-gray-400 text-xs mb-1.5 block">{f.label}</label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      required
                      className="w-full px-4 py-3 rounded-xl text-gray-300 text-sm placeholder-gray-600
                        focus:outline-none focus:border-primary/60 transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <label className="text-gray-400 text-xs mb-1.5 block">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Collaboration / General Inquiry"
                  required
                  className="w-full px-4 py-3 rounded-xl text-gray-300 text-sm placeholder-gray-600
                    focus:outline-none transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                />
              </div>

              <div className="mb-6">
                <label className="text-gray-400 text-xs mb-1.5 block">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or what you have in mind..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl text-gray-300 text-sm placeholder-gray-600
                    focus:outline-none transition-all resize-none"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={sending || sent}
                className="btn-primary w-full justify-center"
              >
                {sending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : sent ? (
                  <><FiCheck /> Message Sent!</>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-sm text-center mt-3"
                >
                  ✅ Thanks! I'll get back to you within 24 hours.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
