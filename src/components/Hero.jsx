import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-zinc-400 font-medium mb-4">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Nagothu Varshitha
          </h1>
          <p className="text-xl md:text-2xl text-muted max-w-2xl leading-relaxed mb-8">
            B.Tech CSE Student (3rd Year) at KL University. 
            Full-stack developer passionate about building scalable and user-centric web applications.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a 
              href="/resume.pdf" 
              download
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-bold hover:scale-105 active:scale-95 transition-all shadow-lg"
            >
              Download Resume <FileText size={18} />
            </a>

            <div className="flex gap-4">
              <a 
                href="https://github.com/varshithanagothu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border hover:border-foreground/50 transition-colors"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/varshitha-nagothu/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border hover:border-foreground/50 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:varshithanagothu05@gmail.com" 
                className="p-3 rounded-full bg-card border border-border hover:border-foreground/50 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
