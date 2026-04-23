import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'ClimateShield AI',
      subtitle: 'AI Shield for Gig Workers',
      description: 'AI-powered system predicting income risks for gig workers. Features real-time dashboards with analytics and simulation for live scenario analysis.',
      tech: ['React.js', 'Node.js', 'AI Models', 'Data Analytics'],
      links: { github: '#', demo: '#' },
    },
    {
      title: 'Full-Stack Job Portal',
      subtitle: 'Career Platform',
      description: 'A robust platform connecting employers and job seekers. Implemented REST APIs, secure authentication, and performance optimization.',
      tech: ['Next.js', 'Express.js', 'MongoDB'],
      links: { github: '#', demo: '#' },
    },
    {
      title: 'Car Rental System',
      subtitle: 'Booking Platform',
      description: 'Comprehensive car rental booking system featuring authentication and RESTful API integration for inventory management.',
      tech: ['React.js', 'Spring Boot', 'MySQL'],
      links: { github: '#', demo: '#' },
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-foreground"></span> Projects
          </h2>

          <div className="grid gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                whileHover={{ y: -10 }}
                className="group relative grid md:grid-cols-5 gap-8 p-8 rounded-3xl bg-card border border-border hover:border-foreground/20 transition-all shadow-xl shadow-background/50"
              >
                <div className="md:col-span-3">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                      {project.subtitle}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 flex items-center gap-2 group-hover:text-foreground transition-colors">
                    {project.title}
                    <ArrowUpRight size={20} className="text-muted group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </h3>
                  <p className="text-muted text-lg mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs font-semibold px-3 py-1 rounded-full bg-background border border-border text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="md:col-span-2 flex flex-col justify-between items-end border-l border-border/50 pl-8">
                  <div className="flex gap-4">
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      href={project.links.github} 
                      className="p-3 rounded-full bg-background border border-border text-muted hover:text-foreground hover:border-foreground transition-all"
                    >
                      <Github size={20} />
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      href={project.links.demo} 
                      className="p-3 rounded-full bg-background border border-border text-muted hover:text-foreground hover:border-foreground transition-all"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  </div>
                  
                  <div className="hidden md:block text-[100px] font-black text-foreground/[0.03] select-none absolute right-8 bottom-0 -z-10 group-hover:text-foreground/[0.05] transition-colors">
                    0{index + 1}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
