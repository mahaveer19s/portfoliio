import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

const iconMap = {
  star: '⭐',
  feedback: '💬',
  enthusiasm: '🔥',
  ai: '🤖',
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(245,158,11,0.06) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          label="Recognition"
          title="Awards & Achievements"
          subtitle="Recognition received for contributions, collaboration, and continuous improvement at TCS."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 text-center group relative overflow-hidden"
            >
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at center, ${ach.color}10 0%, transparent 70%)` }} />

              {/* Icon */}
              <motion.div
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                className="text-4xl mb-4"
              >
                {iconMap[ach.icon]}
              </motion.div>

              {/* Badge ring */}
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl relative"
                style={{
                  background: `${ach.color}15`,
                  border: `2px solid ${ach.color}40`,
                  boxShadow: `0 0 20px ${ach.color}20`
                }}>
                🏆
              </div>

              <span className="text-xs text-gray-500 mb-2 block">{ach.date}</span>
              <h3 className="text-base font-heading font-bold text-white mb-1">{ach.title}</h3>
              <p className="text-xs font-medium mb-3" style={{ color: ach.color }}>{ach.organization}</p>
              <p className="text-gray-400 text-xs leading-relaxed">{ach.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Summary banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 glass-card p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left"
          style={{ borderColor: 'rgba(245,158,11,0.2)' }}
        >
          <div className="text-5xl">🎖️</div>
          <div className="flex-1">
            <h3 className="text-xl font-heading font-bold text-white mb-2">
              4 Awards in My First Year at TCS
            </h3>
            <p className="text-gray-400">
              Recognized across multiple dimensions — technical excellence, peer collaboration, feedback culture,
              and AI adoption — within just my first year at Tata Consultancy Services.
            </p>
          </div>
          <div className="text-center shrink-0">
            <div className="text-3xl font-bold gradient-text font-heading">4</div>
            <div className="text-xs text-gray-500">Awards & Certs</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
