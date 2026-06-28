import { motion } from 'framer-motion';
import { FiExternalLink, FiAward } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 30% 70%, rgba(6,182,212,0.06) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          label="Certifications"
          title="Certified & Verified"
          subtitle="Professional certifications validating my skills across development, testing, and tooling."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.certifications.map((cert, i) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card p-6 flex items-center gap-4 group cursor-pointer"
            >
              {/* Color accent circle */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0
                group-hover:scale-110 transition-transform"
                style={{ background: `${cert.color}`, opacity: 0.9 }}>
                <FiAward size={20} />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-sm mb-1 truncate">{cert.title}</h3>
                <p className="text-gray-400 text-xs">{cert.issuer}</p>
                <p className="text-gray-500 text-xs mt-0.5">{cert.date}</p>
              </div>

              <FiExternalLink size={14} className="text-gray-500 group-hover:text-accent transition-colors shrink-0" />
            </motion.a>
          ))}
        </div>

        {/* Credential note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          All certifications are verified. Click to view credentials.
        </motion.p>
      </div>
    </section>
  );
}
