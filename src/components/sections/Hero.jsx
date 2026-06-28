import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  FiLinkedin, FiGithub, FiMail, FiDownload, FiArrowRight, FiExternalLink
} from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import data from '../../data/portfolio';

const FloatingIcon = ({ icon, className, style }) => (
  <motion.div
    animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 5 + Math.random() * 3, repeat: Infinity, ease: 'easeInOut' }}
    className={`absolute glass w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center text-2xl select-none pointer-events-none ${className}`}
    style={style}
  >
    {icon}
  </motion.div>
);

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
        ctx.fill();
      });

      // Lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  const socialLinks = [
    { icon: <FiLinkedin />, href: data.personal.linkedin, label: 'LinkedIn', color: '#0A66C2' },
    { icon: <FiGithub />, href: data.personal.github, label: 'GitHub', color: '#333' },
    { icon: <SiLeetcode />, href: data.personal.leetcode, label: 'LeetCode', color: '#FFA116' },
    { icon: <SiHackerrank />, href: data.personal.hackerrank, label: 'HackerRank', color: '#00EA64' },
    { icon: <FiMail />, href: `mailto:${data.personal.email}`, label: 'Email', color: '#EA4335' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Grid bg */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(37,99,235,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,235,1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating Tech Icons */}
      <FloatingIcon icon="☕" className="top-32 right-16 md:right-40 opacity-60" />
      <FloatingIcon icon="⚡" className="top-56 left-12 md:left-32 opacity-60" style={{ animationDelay: '1s' }} />
      <FloatingIcon icon="🐳" className="bottom-40 right-24 md:right-56 opacity-50" style={{ animationDelay: '2s' }} />
      <FloatingIcon icon="🔗" className="bottom-60 left-16 md:left-48 opacity-50" style={{ animationDelay: '0.5s' }} />
      <FloatingIcon icon="🛡️" className="top-40 right-1/3 opacity-40 hidden md:flex" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-gray-300 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.05] mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text block">Mahaveer</span>
              <span className="gradient-text">Suthar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl sm:text-2xl text-gray-300 font-medium mb-2 h-8"
            >
              <TypeAnimation
                sequence={data.personal.typingRoles.flatMap(role => [role, 2000])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{ color: '#06B6D4' }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 text-base mb-2"
            >
              {data.personal.title} at{' '}
              <span className="text-primary font-semibold">{data.personal.company}</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-base max-w-xl leading-relaxed mb-10"
            >
              1.7+ years building scalable Java backends, REST APIs & microservices.
              MCA graduate (CGPA 8.1) — engineering quality software and continuous growth.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a href={data.personal.resumeUrl} download className="btn-primary">
                <FiDownload size={16} /> Download Resume
              </a>
              <button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary"
              >
                View Projects <FiArrowRight size={16} />
              </button>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary"
              >
                Hire Me <FiExternalLink size={16} />
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3"
            >
              <span className="text-xs text-gray-500 mr-1">Follow me on</span>
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-300
                    hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all hover:scale-110 text-lg"
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — Avatar / Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Avatar Circle */}
            <div className="relative">
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full p-1"
                style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED, #06B6D4)' }}>
                <div className="w-full h-full rounded-full bg-dark flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
                  <span className="text-8xl md:text-9xl font-heading font-bold gradient-text select-none">MS</span>
                </div>
              </div>

              {/* Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass px-4 py-1.5 rounded-full
                text-xs font-medium text-white whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block mr-2" />
                Open to Work
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-xs mt-6">
              {data.personal.stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="glass-card p-4 text-center"
                >
                  <div className="text-2xl font-bold font-heading gradient-text">
                    {s.value}{s.suffix}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* TCS Badge */}
            <div className="glass px-5 py-3 rounded-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                TCS
              </div>
              <div>
                <p className="text-white text-sm font-medium">Tata Consultancy Services</p>
                <p className="text-gray-400 text-xs">Associate Software Engineer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gray-500 to-transparent" />
      </motion.div>
    </section>
  );
}
