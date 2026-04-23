import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-foreground"></span> Get In Touch
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-muted mb-8 text-lg leading-relaxed">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-6">
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-card border border-border text-muted group-hover:text-foreground group-hover:border-foreground/30 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted uppercase tracking-wider font-bold">Email</p>
                    <a href="mailto:varshithanagothu05@gmail.com" className="text-lg font-medium hover:text-muted transition-colors">
                      varshithanagothu05@gmail.com
                    </a>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-card border border-border text-muted group-hover:text-foreground group-hover:border-foreground/30 transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted uppercase tracking-wider font-bold">Phone</p>
                    <p className="text-lg font-medium">+91 9515554906</p>
                  </div>
                </motion.div>
                
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-card border border-border text-muted group-hover:text-foreground group-hover:border-foreground/30 transition-all">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted uppercase tracking-wider font-bold">Location</p>
                    <p className="text-lg font-medium">Guntur, Andhra Pradesh, India</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-card border border-border shadow-xl">
              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2 ml-1">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-4 rounded-xl bg-background border border-border focus:border-foreground/30 outline-none transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2 ml-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-4 rounded-xl bg-background border border-border focus:border-foreground/30 outline-none transition-all"
                    placeholder="Email Address"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2 ml-1">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-4 rounded-xl bg-background border border-border focus:border-foreground/30 outline-none transition-all resize-none"
                    placeholder="Your Message"
                  ></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl bg-foreground text-background font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-foreground/10"
                >
                  Send Message <Send size={18} />
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
