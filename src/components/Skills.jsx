import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Globe, 
  Cpu, 
  Cloud, 
  Wrench, 
  Database 
} from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    { 
      category: 'Languages', 
      icon: <Code2 size={20} />,
      items: ['Python', 'C', 'SQL'] 
    },
    { 
      category: 'Web Development', 
      icon: <Globe size={20} />,
      items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Express.js', 'REST APIs'] 
    },
    { 
      category: 'Core Computer Science', 
      icon: <Cpu size={20} />,
      items: ['DSA', 'DBMS', 'OS'] 
    },
    { 
      category: 'Cloud', 
      icon: <Cloud size={20} />,
      items: ['Microsoft Azure Fundamentals'] 
    },
    { 
      category: 'Tools', 
      icon: <Wrench size={20} />,
      items: ['Git', 'GitHub', 'Jenkins', 'Linux'] 
    },
    { 
      category: 'Databases', 
      icon: <Database size={20} />,
      items: ['MySQL', 'MongoDB'] 
    },
  ];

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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-foreground/20 transition-all flex flex-col"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-foreground/5 text-foreground">
                    {group.icon}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {group.items.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-medium hover:border-foreground transition-colors"
                    >
                      {skill}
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

export default Skills;
