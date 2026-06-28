import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiSearch, FiX, FiCheckCircle } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import data from '../../data/portfolio';

const filters = [
  { key: 'all', label: 'All Projects' },
  { key: 'backend', label: 'Backend' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'testing', label: 'Testing' },
  { key: 'frontend', label: 'Frontend' },
];

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-dark/90 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="relative glass-card p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white"
        >
          <FiX />
        </button>

        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="section-label">{project.category}</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-white mb-3">{project.title}</h3>
          <p className="text-gray-400 leading-relaxed">{project.longDescription}</p>
        </div>

        <div className="mb-6">
          <h4 className="text-white font-semibold mb-3">Key Highlights</h4>
          <div className="space-y-2">
            {project.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                <FiCheckCircle size={14} className="text-primary shrink-0 mt-0.5" />
                {h}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-white font-semibold mb-3">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map(t => (
              <span key={t} className="tech-badge">{t}</span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <a href={project.github} target="_blank" rel="noreferrer" className="btn-primary flex-1 justify-center">
            <FiGithub size={16} /> View on GitHub
          </a>
          {project.demo !== '#' && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-secondary flex-1 justify-center">
              <FiExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onClick }) {
  const categoryColors = {
    backend: '#2563EB', fullstack: '#7C3AED', testing: '#06B6D4', frontend: '#10B981'
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6 }}
      className="glass-card p-6 cursor-pointer flex flex-col h-full group"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: `${categoryColors[project.category] || '#2563EB'}22`, color: categoryColors[project.category] }}>
          {project.category === 'backend' ? '⚙️' : project.category === 'testing' ? '🧪' : project.category === 'frontend' ? '🎨' : '🚀'}
        </div>
        {project.featured && (
          <span className="text-xs px-2 py-1 rounded-full"
            style={{ background: 'rgba(245,158,11,0.15)', color: '#FCD34D', border: '1px solid rgba(245,158,11,0.3)' }}>
            ⭐ Featured
          </span>
        )}
      </div>

      <h3 className="text-lg font-heading font-semibold text-white mb-2 group-hover:gradient-text transition-all">
        {project.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.slice(0, 4).map(t => (
          <span key={t} className="tech-badge text-xs">{t}</span>
        ))}
        {project.technologies.length > 4 && (
          <span className="tech-badge text-xs">+{project.technologies.length - 4}</span>
        )}
      </div>

      {/* Links */}
      <div className="flex gap-2" onClick={e => e.stopPropagation()}>
        <a href={project.github} target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors py-1.5 px-3 rounded-lg hover:bg-white/5">
          <FiGithub size={13} /> GitHub
        </a>
        {project.demo !== '#' && (
          <a href={project.demo} target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-accent hover:text-white transition-colors py-1.5 px-3 rounded-lg hover:bg-white/5">
            <FiExternalLink size={13} /> Demo
          </a>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          className="ml-auto text-xs text-primary hover:text-white transition-colors py-1.5 px-3 rounded-lg hover:bg-white/5"
        >
          Details →
        </button>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = data.projects.filter(p => {
    const matchFilter = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Projects"
          title="Things I've Built"
          subtitle="A selection of projects spanning backend systems, APIs, microservices, and full-stack applications."
        />

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search projects or technologies..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl glass text-gray-300 text-sm placeholder-gray-500
                focus:outline-none focus:border-primary/50 transition-colors"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === f.key
                    ? 'text-white shadow-lg shadow-primary/30'
                    : 'glass text-gray-400 hover:text-white'
                }`}
                style={activeFilter === f.key ? {
                  background: 'linear-gradient(135deg, #2563EB, #7C3AED)'
                } : {}}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-gray-500 text-sm mb-6">
          Showing {filtered.length} of {data.projects.length} projects
        </p>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects found matching your search.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
