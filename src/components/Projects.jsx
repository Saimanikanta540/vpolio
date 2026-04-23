import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Job Portal',
      status: 'In Progress',
      description: 'Full-stack platform connecting employers and job seekers with a seamless interface.',
      tech: ['Next.js', 'Express.js', 'MongoDB'],
      links: { github: '#', demo: '#' },
    },
    {
      title: 'Car Rental System',
      status: 'Completed',
      description: 'Comprehensive booking system with secure authentication and inventory management.',
      tech: ['React.js', 'Spring Boot', 'MySQL'],
      links: { github: '#', demo: '#' },
    },
    {
      title: 'WhatsApp Bot',
      status: 'Completed',
      description: 'Automation bot designed for high-volume messaging and customer interaction.',
      tech: ['A360', 'UI Path'],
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

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                whileHover={{ y: -5 }}
                className="group relative p-8 rounded-2xl bg-card border border-border hover:border-foreground/20 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted mb-2 block">
                      {project.status}
                    </span>
                    <h3 className="text-2xl font-bold group-hover:text-foreground/90 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-4">
                    <a href={project.links.github} className="text-muted hover:text-foreground transition-colors">
                      <Github size={20} />
                    </a>
                    <a href={project.links.demo} className="text-muted hover:text-foreground transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <p className="text-muted mb-6 max-w-xl">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-medium px-2 py-1 rounded bg-background border border-border text-muted">
                      {t}
                    </span>
                  ))}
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
