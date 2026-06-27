import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { ArrowUpRight, X, Calendar, User, Tag, Briefcase } from 'lucide-react';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'branding' | 'print' | 'digital'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const categories: { id: 'all' | 'branding' | 'print' | 'digital'; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'branding', label: 'Branding & Systems' },
    { id: 'print', label: 'Print & Editorial' },
    { id: 'digital', label: 'Digital Curation' },
  ];

  return (
    <section 
      id="projects" 
      className="py-24 md:py-32 bg-brand-rose/60 border-t border-brand-border/40"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Section Heading - Fades straight up */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-105px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-accent mb-2">02 / Portfolio Showcase</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brand-charcoal">
              Selected Case Studies
            </h2>
          </motion.div>

          {/* Category Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-2 border-b border-brand-border/60 pb-2 md:pb-0 md:border-none"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 relative border-b-2 ${
                  activeCategory === cat.id 
                    ? 'border-brand-accent text-brand-charcoal' 
                    : 'border-transparent text-brand-muted hover:text-brand-charcoal'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Dynamic Project Grid - Fades straight up with slight layout orchestration */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer flex flex-col h-full bg-brand-cream border border-brand-border/40 hover:border-brand-accent/40 hover:shadow-lg hover:shadow-brand-accent/5 transition-all duration-500 overflow-hidden relative"
              >
                {/* Image Container with Custom Hover Zoom */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-brand-peach relative">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Elegant Hover Overlay */}
                  <div className="absolute inset-0 bg-brand-charcoal/5 group-hover:bg-brand-charcoal/10 transition-colors duration-400" />
                  
                  {/* Category Accent Badge */}
                  <div className="absolute top-4 left-4 bg-brand-cream/90 backdrop-blur-sm border border-brand-border px-3 py-1 text-[9px] font-mono uppercase tracking-widest text-brand-charcoal">
                    {project.category}
                  </div>
                </div>

                {/* Information Layer */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="font-mono text-[10px] text-brand-accent tracking-wider font-semibold">
                      {project.id === "solace-journal" 
                        ? "Can Design Any Kind Of Planner" 
                        : project.id === "form-line-poster"
                          ? "Can design Journal according to your liking"
                          : project.id === "laura-skincare"
                            ? "Can design Social Media Assets of your liking"
                            : project.id === "aetheris-digital"
                              ? "Can design Brand kit and stationary for you"
                              : project.id === "nectar-honey"
                                ? "Can design Brand packaging for you"
                                : project.id === "mesa-collective"
                                  ? "Can design Any kind of Book Cover for you"
                                  : `${project.client} — ${project.year}`}
                    </span>
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="text-brand-muted group-hover:text-brand-accent transition-colors duration-300"
                    >
                      <ArrowUpRight size={18} />
                    </motion.div>
                  </div>
                  
                  <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-brand-charcoal mb-4 group-hover:text-brand-accent transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Summary Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tags.slice(0, 3).map(tag => (
                      <span 
                        key={tag}
                        className="font-mono text-[9px] uppercase tracking-wider bg-brand-peach text-brand-muted px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-brand-cream/50 rounded-lg border border-dashed border-brand-border">
            <p className="font-sans text-brand-muted text-sm">No design cases found in this category.</p>
          </div>
        )}

      </div>

      {/* RETHINK PROJECT DETAIL DRAWER (COMPREHENSIVE CASE STUDY MODAL) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden select-none">
            {/* Backdrop Shading */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-brand-charcoal"
            />

            {/* CASE STUDY SLIDE-OVER DRAWER COMPONENT */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="relative w-full max-w-3xl h-full bg-brand-cream flex flex-col shadow-2xl z-10 overflow-y-auto"
            >
              {/* Drawer Top Navigation Bar */}
              <div className="sticky top-0 bg-brand-cream/95 backdrop-blur-md border-b border-brand-border z-20 px-6 py-4 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-accent font-medium">
                  Case Study / {selectedProject.category}
                </span>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-brand-rose rounded-full transition-colors duration-200 text-brand-charcoal"
                  aria-label="Close Case Study"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Case Study Scrollable Body */}
              <div className="px-6 py-8 md:p-12 space-y-12">
                
                {/* Meta details header Grid banner */}
                <div>
                  <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-brand-charcoal mb-6 mt-2">
                    {selectedProject.title}
                  </h1>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-brand-border/80 py-6">
                    <div>
                      <span className="font-mono text-[10px] text-brand-accent uppercase tracking-wider block mb-1">Client</span>
                      <span className="font-sans text-sm font-semibold text-brand-charcoal flex items-center gap-1.5"><User size={13} className="text-brand-muted" />{selectedProject.client}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-brand-accent uppercase tracking-wider block mb-1">Project Year</span>
                      <span className="font-sans text-sm font-semibold text-brand-charcoal flex items-center gap-1.5"><Calendar size={13} className="text-brand-muted" />{selectedProject.year}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-brand-accent uppercase tracking-wider block mb-1">Focus</span>
                      <span className="font-sans text-sm font-semibold text-brand-charcoal flex items-center gap-1.5"><Briefcase size={13} className="text-brand-muted" /> {selectedProject.category}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-brand-accent uppercase tracking-wider block mb-1">Tags</span>
                      <span className="font-sans text-xs font-medium text-brand-charcoal flex items-center gap-1.5"><Tag size={13} className="text-brand-muted" /> {selectedProject.tags.join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Hero Showcase High Res Image */}
                <div className="aspect-[16:10] overflow-hidden bg-brand-peach border border-brand-border">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* 1. Problem / Brief */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-brand-accent font-semibold">01</span>
                    <h2 className="font-display text-xl font-bold text-brand-charcoal uppercase tracking-wider">The Problem & Brief</h2>
                  </div>
                  <p className="font-sans text-brand-muted text-base leading-relaxed font-light pl-6 border-l-2 border-brand-accent/30">
                    {selectedProject.brief}
                  </p>
                </div>

                {/* 2. Design Process (Numbered) */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-brand-accent font-semibold">02</span>
                    <h2 className="font-display text-xl font-bold text-brand-charcoal uppercase tracking-wider">The Design Process</h2>
                  </div>
                  <div className="pl-6 space-y-8">
                    {selectedProject.process.map((step, index) => (
                      <div key={step.title} className="relative flex flex-col md:flex-row gap-4">
                        {/* Custom big structural index */}
                        <div className="md:w-12 shrink-0">
                          <span className="font-mono text-3xl font-light text-brand-accent/40 block leading-none">
                            (0{index + 1})
                          </span>
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-display text-base font-bold text-brand-charcoal">
                            {step.title}
                          </h3>
                          <p className="font-sans text-brand-muted text-sm leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Secondary Showcase Image */}
                {selectedProject.secondaryImageUrl && (
                  <div className="aspect-[16:10] overflow-hidden bg-brand-peach border border-brand-border">
                    <img
                      src={selectedProject.secondaryImageUrl}
                      alt={`${selectedProject.title} Detail`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Deliverables Section (if any) */}
                {selectedProject.deliverables && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-brand-accent font-semibold">
                        {selectedProject.id === "aetheris-digital" ? "03" : "05"}
                      </span>
                      <h2 className="font-display text-xl font-bold text-brand-charcoal uppercase tracking-wider">
                        {selectedProject.id === "laura-skincare" ? "05 DELIVERABLES" : "DELIVERABLES"}
                      </h2>
                    </div>
                    <div className="font-sans text-brand-muted text-base leading-relaxed font-light pl-6">
                      <ul className="space-y-2">
                        {selectedProject.deliverables.map((item, idx) => {
                          if (item.trim() === "") {
                            return <div key={idx} className="h-2" />;
                          }
                          const isHeader = !item.startsWith('.') && !item.startsWith('-') && !item.startsWith('•') && 
                            (item === "Logo Design" || item === "Brand Stationery" || item === "Corporate Assets" || item === "Brand Merchandise");
                          
                          if (isHeader) {
                            return (
                              <li key={idx} className="font-display text-sm font-bold text-brand-charcoal mt-4 mb-1 uppercase tracking-wider list-none">
                                {item}
                              </li>
                            );
                          }
                          return (
                            <li key={idx} className="text-sm font-sans text-brand-muted pl-4 flex items-center gap-2 list-none">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
                              {item.startsWith('.') ? item.substring(1).trim() : item}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Project Details (if any) */}
                {selectedProject.projectDetails && (
                  <div className="bg-brand-peach/50 p-8 border border-brand-border space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-brand-accent font-semibold">04</span>
                      <h2 className="font-display text-sm font-bold text-brand-charcoal uppercase tracking-wider">PROJECT DETAILS</h2>
                    </div>
                    <div className="font-sans text-brand-charcoal text-sm leading-relaxed pl-6 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                      <p><span className="font-semibold text-brand-charcoal">Client:</span> {selectedProject.projectDetails.client}</p>
                      <p><span className="font-semibold text-brand-charcoal">Industry:</span> {selectedProject.projectDetails.industry}</p>
                      <p><span className="font-semibold text-brand-charcoal">Services:</span> {selectedProject.projectDetails.services}</p>
                      <p><span className="font-semibold text-brand-charcoal">Tools Used:</span> {selectedProject.projectDetails.tools}</p>
                    </div>
                  </div>
                )}

                {/* Specs (if any) */}
                {selectedProject.specs && (
                  <div className="bg-brand-peach/50 p-8 border border-brand-border space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-brand-accent font-semibold">05</span>
                      <h2 className="font-display text-sm font-bold text-brand-charcoal uppercase tracking-wider">PROJECT DETAILS</h2>
                    </div>
                    <div className="font-sans text-brand-charcoal text-sm leading-relaxed pl-6 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                      <p><span className="font-semibold text-brand-charcoal">Role:</span> {selectedProject.specs.role}</p>
                      <p><span className="font-semibold text-brand-charcoal">Tools:</span> {selectedProject.specs.tools}</p>
                      <p><span className="font-semibold text-brand-charcoal">Format:</span> {selectedProject.specs.format}</p>
                      <p><span className="font-semibold text-brand-charcoal">Pages:</span> {selectedProject.specs.pages}</p>
                      <p><span className="font-semibold text-brand-charcoal">Style:</span> {selectedProject.specs.style}</p>
                    </div>
                  </div>
                )}

                {/* 3. Final Result */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-brand-accent font-semibold">
                      {selectedProject.id === "aetheris-digital" ? "05" : "03"}
                    </span>
                    <h2 className="font-display text-xl font-bold text-brand-charcoal uppercase tracking-wider">The Final Result</h2>
                  </div>
                  <p className="font-sans text-brand-muted text-base leading-relaxed font-light pl-6 whitespace-pre-line">
                    {selectedProject.result}
                  </p>
                </div>

                {/* 4. Outcome */}
                <div className="bg-brand-peach p-8 border border-brand-border space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-brand-accent font-semibold">
                      {selectedProject.id === "aetheris-digital" ? "06" : "04"}
                    </span>
                    <h2 className="font-display text-lg font-bold text-brand-charcoal uppercase tracking-wider">The Outcome</h2>
                  </div>
                  <p className="font-sans text-brand-charcoal text-base leading-relaxed pl-6 font-medium">
                    {selectedProject.outcome}
                  </p>
                </div>

                {/* Inline CTA block inside Case Study */}
                <div className="border-t border-brand-border/60 pt-10 text-center space-y-4">
                  <h4 className="font-display text-lg font-bold text-brand-charcoal">Impressed by this outcome?</h4>
                  <p className="font-sans text-xs text-brand-muted max-w-md mx-auto">
                    Let's collaborate to bring Esha's aesthetic rigor and goal-oriented design process to your brand.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      // Scroll smoothly to contact form
                      const contactSec = document.getElementById('contact');
                      if (contactSec) {
                        contactSec.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="inline-block px-8 py-3 bg-brand-charcoal text-white hover:bg-brand-muted transition-colors duration-300 tracking-wider text-xs uppercase font-semibold mt-2"
                  >
                    Start a Conversation
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
