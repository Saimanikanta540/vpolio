import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';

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
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <p className="text-muted leading-relaxed">
                {/* Highly motivated full-stack developer with experience in React, Spring Boot, and Express.js. 
                I thrive on solving complex problems and creating seamless digital experiences. */}
                Highly motivated 2nd-year B.Tech CSE student at KL University with hands-on experience in full-stack web
development. Proficient in crafting dynamic user interfaces with React and building robust back-end systems
using Spring Boot and Express.js. Eager to apply and expand my skills in a challenging role, contributing to the
development of efficient and user-centric web applications.
              </p>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                <GraduationCap className="text-foreground shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold">KL University</h3>
                  <p className="text-sm text-muted">B.Tech CSE Student (2nd Year)</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                <Award className="text-foreground shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold">CGPA: 9.4/10</h3>
                  <p className="text-sm text-muted">Academic Excellence</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-card border border-border text-center">
                <h4 className="font-bold text-2xl">4+</h4>
                <p className="text-xs text-muted uppercase tracking-wider">Languages</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border text-center">
                <h4 className="font-bold text-2xl">3+</h4>
                <p className="text-xs text-muted uppercase tracking-wider">Projects</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border text-center">
                <h4 className="font-bold text-2xl">2+</h4>
                <p className="text-xs text-muted uppercase tracking-wider">Years Study</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border text-center">
                <h4 className="font-bold text-2xl">Full</h4>
                <p className="text-xs text-muted uppercase tracking-wider">Stack Skills</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
