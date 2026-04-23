import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, ExternalLink } from 'lucide-react';

const Achievements = () => {
  const certifications = [
    { title: 'Microsoft Azure Fundamentals (AZ-900)',
       issuer: 'Microsoft' ,
       link: 'https://drive.google.com/file/d/15qkl9Hms7VhntXzTLgxlPpBt6Sf_04eU/view?usp=sharing'},
    { 
      title: 'Oracle Generative AI Certification', 
      issuer: 'Oracle',
      link: 'https://drive.google.com/file/d/1bkzVTewmLm0Hl10f_iEcsiBg9qYUo95f/view?usp=sharing'
    }
  ];

  const leadership = [
    {
      role: 'Core Organizer',
      org: 'RPA Club, KL University',
      desc: 'Conducted workshops and led technical sessions for students.'
    }
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-card/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <ShieldCheck className="text-foreground" size={24} /> Certifications
              </h2>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
                  >
                    <div>
                      <h3 className="font-bold text-sm">{cert.title}</h3>
                      <p className="text-xs text-muted">{cert.issuer}</p>
                    </div>
                    {cert.link && (
                      <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-foreground/5 text-muted hover:text-foreground transition-all"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Users className="text-foreground" size={24} /> Leadership
              </h2>
              <div className="space-y-4">
                {leadership.map((lead, i) => (
                  <div 
                    key={i}
                    className="p-6 rounded-2xl bg-card border border-border shadow-sm"
                  >
                    <h3 className="font-bold text-lg mb-1">{lead.role}</h3>
                    <p className="text-sm font-bold text-muted uppercase tracking-wider mb-3">{lead.org}</p>
                    <p className="text-sm text-muted leading-relaxed">{lead.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
