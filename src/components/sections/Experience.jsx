import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      {/* Section bg accent */}
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(37,99,235,0.08) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          label="Work Experience"
          title="Where I've Worked"
          subtitle="My professional journey building enterprise software at scale."
        />

        <div className="max-w-4xl mx-auto">
          {data.experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative"
            >
              {/* Timeline connector */}
              <div className="absolute left-6 top-16 bottom-0 w-px bg-gradient-to-b from-primary/40 to-transparent
                hidden md:block" />

              <div className="flex gap-6">
                {/* Timeline dot */}
                <div className="hidden md:flex shrink-0 w-12 h-12 rounded-xl items-center justify-center font-bold text-sm
                  text-white mt-4 relative z-10"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
                  {exp.logo}
                </div>

                {/* Card */}
                <div className="glass-card p-8 flex-1 mb-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-heading font-bold text-white mb-1">{exp.role}</h3>
                      <p className="text-primary font-semibold text-lg">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <FiCalendar size={14} className="text-accent" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <FiMapPin size={14} className="text-accent" />
                        {exp.location}
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)', color: '#93C5FD' }}>
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed mb-6">{exp.description}</p>

                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <FiBriefcase size={16} className="text-primary" />
                      Key Responsibilities
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {exp.responsibilities.map((r, ri) => (
                        <div key={ri} className="flex items-start gap-2 text-sm text-gray-400">
                          <FiCheckCircle size={14} className="text-primary shrink-0 mt-0.5" />
                          {r}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3 text-sm">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map(t => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Currently working indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 ml-0 md:ml-18 pl-0 md:pl-4"
          >
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-400 text-sm">Currently contributing here</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
