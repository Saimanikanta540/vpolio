import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { category: 'Languages', items: ['C', 'Java', 'Python', 'JavaScript'] },
    { category: 'Frameworks', items: ['React.js', 'Next.js', 'Express.js', 'Spring Boot'] },
    { category: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Postman'] },
  ];

  const softSkills = ['Time Management', 'Team Collaboration', 'Adaptability', 'Communication'];

  return (
    <section id="skills" className="py-20 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-foreground"></span> Skills
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.items.map((skill) => (
                      <span 
                        key={skill}
                        className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:border-foreground transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">
                  Soft Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {softSkills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6 rounded-2xl bg-gradient-to-br from-card to-background border border-border shadow-sm">
                <h3 className="text-xl font-bold mb-2">Learning Daily</h3>
                <p className="text-muted text-sm leading-relaxed">
                  Currently exploring advanced system design patterns and cloud architecture to build more resilient applications.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
