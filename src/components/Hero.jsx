import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-xs font-medium text-muted mb-6">
            <Sparkles size={14} className="text-foreground" />
            <span>Available for new opportunities</span>
          </div>
          <h2 className="text-muted font-medium mb-4">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Nagothu Varshitha
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground/80 mb-8 tracking-tight">
            AI & Full Stack Developer
          </h3>
          <p className="text-xl text-muted max-w-2xl leading-relaxed mb-10">
            {/* Highly motivated Computer Science undergraduate with expertise in Full-Stack Development, 
            Data Engineering, and AI-driven systems. */}
                            Highly motivated Computer Science undergraduate with expertise in <span className="text-foreground font-medium">Full-Stack Development, Data Engineering,
and AI-driven systems.</span> Skilled in building scalable applications, designing data pipelines, and solving real-world
problems using data structures, algorithms, and cloud technologies. Strong experience in developing end-toend systems with performance optimization, <span className="text-foreground font-medium">REST APIs</span>, and modern frameworks.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf" 
              download
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-bold transition-all shadow-lg shadow-foreground/10"
            >
              Download Resume <FileText size={18} />
            </motion.a>

            <div className="flex gap-4">
              {[
                { icon: <Github size={20} />, href: "https://github.com/varshithanagothu" },
                { icon: <Linkedin size={20} />, href: "#" },
                { icon: <Mail size={20} />, href: "mailto:varshithanagothu05@gmail.com" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  whileHover={{ y: -3, backgroundColor: "var(--color-foreground)", color: "var(--color-background)" }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-card border border-border transition-colors text-muted hover:border-foreground"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
