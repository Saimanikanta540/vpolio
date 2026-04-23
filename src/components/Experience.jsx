import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'AI Intern',
      company: 'Codtech IT Solutions',
      period: 'Jun – Jul 2025',
      description: 'Worked on data preprocessing and AI pipelines, contributing to the development of robust machine learning models.'
    }
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-foreground"></span> Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="relative pl-8 border-l-2 border-border group transition-all"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-border group-hover:border-foreground transition-colors" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <span className="text-sm font-bold text-muted uppercase tracking-wider">{exp.period}</span>
                </div>
                <h4 className="text-foreground/70 font-medium mb-4 flex items-center gap-2">
                  <Briefcase size={16} /> {exp.company}
                </h4>
                <p className="text-muted leading-relaxed max-w-2xl">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
