import { motion } from 'framer-motion';
import { FiCalendar, FiAward } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Education"
          title="Academic Background"
          subtitle="A solid academic foundation that complements my real-world engineering experience."
        />

        <div className="max-w-3xl mx-auto space-y-8">
          {data.education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 relative overflow-hidden"
            >
              {/* Accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ background: 'linear-gradient(to bottom, #2563EB, #7C3AED)' }} />

              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-heading font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-primary font-semibold">{edu.institution}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <FiCalendar size={14} className="text-accent" />
                    {edu.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FiAward size={14} className="text-yellow-400" />
                    <span className="text-yellow-300 font-medium">{edu.grade}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed mb-4">{edu.description}</p>

              <div className="flex flex-wrap gap-2">
                {edu.highlights.map(h => (
                  <span key={h} className="tech-badge text-xs">{h}</span>
                ))}
              </div>

              {/* Special badge for MCA */}
              {edu.grade.includes('8.1') && (
                <div className="absolute top-4 right-4 md:static md:mt-4 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#34D399' }}>
                  ✨ Completed while working full-time at TCS
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
