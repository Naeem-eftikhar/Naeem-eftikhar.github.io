import React, { useState } from 'react';
import { projects } from '../data';
import { ProjectItem } from '../types';
import { ExternalLink, Tag, Trophy, Cpu, Eye, X, HelpCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ecommerce' | 'va' | 'marketing'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Interactive Project Showcase
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            A curated portfolio of actual campaigns, listing overhauls, and e-commerce setups managed by Naeem. Filter by category to explore specific metrics.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'ecommerce', label: 'E-commerce Management' },
            { id: 'va', label: 'eBay & Amazon VA' },
            { id: 'marketing', label: 'Digital Marketing' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-white text-slate-600 border border-slate-100 hover:border-slate-200 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-2xs hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white text-xs font-mono font-medium flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" /> Click card for full analysis
                      </span>
                    </div>

                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-indigo-600 text-2xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs border border-white/50">
                      {project.category === 'ecommerce' ? 'E-commerce' : project.category === 'va' ? 'Virtual Assistant' : 'Marketing'}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-lg font-display font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                      {project.description}
                    </p>

                    {/* Performance Metric Banner */}
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100 mb-4 flex items-start gap-2.5">
                      <Trophy className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-4xs font-mono uppercase tracking-wider text-emerald-800 font-bold block">Verified Performance Metric</span>
                        <span className="text-xs font-semibold text-emerald-900 font-display block leading-tight mt-0.5">{project.metrics}</span>
                      </div>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="bg-slate-50 text-slate-500 text-3xs font-mono px-2 py-0.5 rounded-md border border-slate-100">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-slate-400 text-3xs font-mono px-1.5 py-0.5">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="px-6 pb-6 pt-3 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-xs text-indigo-600 font-semibold flex items-center gap-1 group-hover:underline cursor-pointer" onClick={() => setSelectedProject(project)}>
                    View Case Study <ArrowRight className="h-3 w-3" />
                  </span>
                  
                  {project.ebayAmazonSpecific && (
                    <span className="bg-amber-50 text-amber-700 text-4xs font-mono font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider border border-amber-100">
                      eBay & Amazon Authored
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal Case Study Drawer */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Thumbnail */}
                <div className="relative h-64 bg-slate-100 shrink-0">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-6">
                    <div>
                      <span className="bg-indigo-600 text-white text-4xs font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wider mb-2 inline-block">
                        {selectedProject.category === 'ecommerce' ? 'E-commerce' : selectedProject.category === 'va' ? 'Virtual Assistant' : 'Marketing'}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight">
                        {selectedProject.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white backdrop-blur-xs text-slate-700 hover:text-slate-900 p-2 rounded-full shadow-md transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Modal Content Scrollable */}
                <div className="p-6 overflow-y-auto space-y-6">
                  
                  {/* Performance Metric Headline */}
                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex items-start gap-3">
                    <div className="bg-emerald-100 rounded-lg p-1.5 shrink-0">
                      <Trophy className="h-5 w-5 text-emerald-700" />
                    </div>
                    <div>
                      <span className="text-3xs font-mono uppercase tracking-wider text-emerald-800 font-bold block">Key Deliverable Achievement</span>
                      <p className="text-sm font-semibold text-emerald-950 font-display mt-0.5 leading-snug">{selectedProject.metrics}</p>
                    </div>
                  </div>

                  {/* Summary Description */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Case Study Overview</h4>
                    <p className="text-sm text-slate-600 leading-relaxed text-justify">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Tech stack list */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                      <Cpu className="h-3.5 w-3.5 text-indigo-500" /> System Technologies & Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-indigo-50/50 text-indigo-700 text-xs font-mono px-3 py-1 rounded-lg border border-indigo-100/50">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Strategic Takeaway */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-600 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                      <AlertCircle className="h-4 w-4 text-slate-400" />
                      <span>Role Scope & Responsibilities:</span>
                    </div>
                    <p>
                      Naeem performed the operational audits, supplier pipeline management (dropshipping products matching strict margin parameters), keyword indexing optimization on platforms (eBay & Amazon), and targeted advertising setups.
                    </p>
                  </div>

                </div>

                {/* Modal Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close Study
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
