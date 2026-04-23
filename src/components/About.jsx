import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-foreground"></span> About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-muted text-lg leading-relaxed">
                {/* Highly motivated Computer Science undergraduate with expertise in 
                <span className="text-foreground font-medium"> Full-Stack Development, Data Engineering, and AI-driven systems</span>. 
                Skilled in building scalable applications, REST APIs, and cloud-based solutions. */}
                Highly motivated Computer Science undergraduate with expertise in Full-Stack Development, 
            Data Engineering, and AI-driven systems. 
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                  <GraduationCap className="text-foreground shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">B.Tech CSE, KL University</h3>
                    <p className="text-sm text-muted">2023 – 2027</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                  <Award className="text-foreground shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">CGPA: 9.3/10</h3>
                    <p className="text-sm text-muted">Academic Excellence</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                  <MapPin className="text-foreground shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-sm text-muted">Guntur, Andhra Pradesh</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 h-fit">
              {[
                { label: 'Languages', value: '3+' },
                { label: 'Projects', value: '5+' },
                { label: 'Years Study', value: '3rd' },
                { label: 'Certifications', value: '2+' }
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5, borderColor: "var(--color-foreground)" }}
                  className="p-6 rounded-2xl bg-card border border-border text-center transition-all"
                >
                  <h4 className="font-bold text-3xl mb-1 tracking-tight">{stat.value}</h4>
                  <p className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
