import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiServer, FiZap, FiAward, FiBook, FiUsers } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

const traits = [
  { icon: <FiCode />, title: 'Backend Development', desc: 'Java, Spring Boot, REST APIs & Microservices', color: '#2563EB' },
  { icon: <FiServer />, title: 'API & Testing', desc: 'Manual testing, API testing with Postman & Rest Assured', color: '#7C3AED' },
  { icon: <FiZap />, title: 'Problem Solving', desc: 'Debugging, optimization & clean code principles', color: '#06B6D4' },
  { icon: <FiAward />, title: 'Recognition', desc: 'Star Team Award & TCS AI Spark Appreciation', color: '#F59E0B' },
  { icon: <FiBook />, title: 'Continuous Learner', desc: 'MCA while working full-time — CGPA 8.1', color: '#10B981' },
  { icon: <FiUsers />, title: 'Team Collaboration', desc: 'Agile, cross-functional team environments', color: '#EC4899' },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="About Me"
          title="Passionate Engineer, Lifelong Learner"
          subtitle="Building robust, scalable backend systems while continuously growing as an engineer and a professional."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left — Photo placeholder + decorative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-3xl scale-105 opacity-20"
                style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', filter: 'blur(20px)' }} />

              <div className="glass-card p-8 max-w-sm relative z-10">
                {/* Initials */}
                <div className="w-24 h-24 rounded-2xl mx-auto mb-6 flex items-center justify-center text-4xl font-bold font-heading gradient-text"
                  style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.3)' }}>
                  MS
                </div>

                <h3 className="text-xl font-heading font-bold text-white text-center mb-1">Mahaveer Suthar</h3>
                <p className="text-accent text-sm text-center mb-6">Associate Software Engineer</p>

                <div className="space-y-3 text-sm">
                  {[
                    { label: 'Company', value: 'Tata Consultancy Services' },
                    { label: 'Experience', value: '1.7+ Years' },
                    { label: 'Education', value: 'MCA (CGPA 8.1)' },
                    { label: 'Location', value: 'Hyderabad, India' },
                    { label: 'Specialization', value: 'Java / Spring Boot' },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="text-gray-200 font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-3 rounded-xl text-center"
                  style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                  <span className="text-green-400 text-xs font-medium">✓ Available for New Opportunities</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {data.personal.bio}
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              What sets me apart is my ability to balance real-world engineering work with rigorous academic pursuits —
              completing my MCA while contributing meaningfully to production systems at TCS. I bring
              both academic rigor and practical, hands-on software engineering experience to every project.
            </p>

            <div className="flex flex-wrap gap-2">
              {['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'SQL', 'Docker', 'Git', 'Agile', 'API Testing', 'Manual Testing'].map(t => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Counter */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {data.personal.stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="text-3xl font-bold font-heading gradient-text mb-1">
                {inView && (
                  <CountUp end={s.value} decimals={s.value % 1 !== 0 ? 1 : 0} duration={2} />
                )}
                {s.suffix}
              </div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Trait Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {traits.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-6 flex items-start gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg shrink-0
                group-hover:scale-110 transition-transform"
                style={{ background: `${t.color}22`, border: `1px solid ${t.color}44`, color: t.color }}>
                {t.icon}
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1 font-heading">{t.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
