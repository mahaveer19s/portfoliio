import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiCode, FiLayout, FiServer, FiCheckSquare, FiDatabase, FiTool, FiHeart
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

const categories = [
  { key: 'programming', label: 'Programming', icon: <FiCode /> },
  { key: 'backend', label: 'Backend', icon: <FiServer /> },
  { key: 'frontend', label: 'Frontend', icon: <FiLayout /> },
  { key: 'testing', label: 'Testing', icon: <FiCheckSquare /> },
  { key: 'database', label: 'Database', icon: <FiDatabase /> },
  { key: 'tools', label: 'Tools', icon: <FiTool /> },
];

const softSkills = ['Problem Solving', 'Teamwork', 'Communication', 'Leadership', 'Time Management', 'Adaptability'];

function SkillBar({ name, level, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="mb-5"
    >
      <div className="flex justify-between mb-2">
        <span className="text-gray-300 text-sm font-medium">{name}</span>
        <span className="text-gray-400 text-xs">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('programming');
  const skills = data.skills[active] || [];

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 20% 60%, rgba(124,58,237,0.08) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          label="Technical Skills"
          title="My Technology Stack"
          subtitle="A curated set of technologies I use to build robust, scalable software."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <motion.button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === cat.key
                  ? 'text-white shadow-lg shadow-primary/30'
                  : 'glass text-gray-400 hover:text-white'
              }`}
              style={active === cat.key ? {
                background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              } : {}}
            >
              {cat.icon} {cat.label}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Skill Bars */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-8"
          >
            <h3 className="text-lg font-heading font-semibold text-white mb-6 flex items-center gap-2">
              {categories.find(c => c.key === active)?.icon}
              {categories.find(c => c.key === active)?.label} Skills
            </h3>
            {skills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 0.08} />
            ))}
          </motion.div>

          {/* All Skills as Bubbles */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-heading font-semibold text-white mb-6">All Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {Object.values(data.skills).flat().map((s, i) => (
                <motion.span
                  key={`${s.name}-${i}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.02 }}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all cursor-default
                    hover:border-primary/60 hover:bg-primary/15"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#D1D5DB'
                  }}
                >
                  {s.name}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Skills */}
        <div className="glass-card p-8">
          <div className="flex items-center gap-2 mb-6">
            <FiHeart className="text-pink-400" />
            <h3 className="text-lg font-heading font-semibold text-white">Soft Skills</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {softSkills.map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center p-4 rounded-xl transition-all hover:scale-105"
                style={{
                  background: 'rgba(37,99,235,0.06)',
                  border: '1px solid rgba(37,99,235,0.15)'
                }}
              >
                <div className="text-2xl mb-2">{['🧩','🤝','💬','🎯','⏱️','🔄'][i]}</div>
                <p className="text-gray-300 text-xs font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
