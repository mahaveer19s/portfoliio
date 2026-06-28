import { motion } from 'framer-motion';
import { FiLinkedin, FiGithub, FiMail, FiArrowUp, FiHeart } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import data from '../../data/portfolio';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: <FiLinkedin />, href: data.personal.linkedin, label: 'LinkedIn' },
  { icon: <FiGithub />, href: data.personal.github, label: 'GitHub' },
  { icon: <SiLeetcode />, href: data.personal.leetcode, label: 'LeetCode' },
  { icon: <SiHackerrank />, href: data.personal.hackerrank, label: 'HackerRank' },
  { icon: <FiMail />, href: `mailto:${data.personal.email}`, label: 'Email' },
];

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      {/* Subtle gradient top */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(37,99,235,0.4), rgba(124,58,237,0.4), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold font-heading text-white"
                style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
                MS
              </div>
              <div>
                <p className="text-white font-heading font-semibold">Mahaveer Suthar</p>
                <p className="text-gray-500 text-xs">Associate Software Engineer</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Building scalable Java backends, REST APIs and microservices at Tata Consultancy Services.
              Open to new opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-heading">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map(l => (
                <button
                  key={l.label}
                  onClick={() => scrollTo(l.href)}
                  className="text-gray-500 hover:text-white text-sm text-left transition-colors"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-heading">Connect</h4>
            <div className="flex flex-wrap gap-3 mb-4">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-400
                    hover:text-white hover:border-primary/40 transition-all hover:scale-110 text-base"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <a href={data.personal.resumeUrl} download
              className="text-primary text-sm hover:text-white transition-colors inline-flex items-center gap-1">
              ↓ Download Resume
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Mahaveer Suthar. Crafted with
            <FiHeart size={12} className="text-red-400" />
            in Jaipur, India.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-gray-500 hover:text-white text-sm flex items-center gap-1.5 transition-colors"
          >
            Back to top <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
