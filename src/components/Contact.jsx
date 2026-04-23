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
              <p className="text-muted mb-8 text-lg">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-card border border-border text-foreground">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Email</p>
                    <a href="mailto:varshithanagothu05@gmail.com" className="font-medium hover:text-muted transition-colors">
                      varshithanagothu05@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-card border border-border text-foreground">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Phone</p>
                    <p className="font-medium">+91 9515554906</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-card border border-border text-foreground">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Location</p>
                    <p className="font-medium">Narasaraopet, AP, India</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-foreground/30 outline-none transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-foreground/30 outline-none transition-colors"
                  placeholder="Email Address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-foreground/30 outline-none transition-colors resize-none"
                  placeholder="Your Message"
                ></textarea>
              </div>
              <button className="w-full py-4 rounded-xl bg-foreground text-background font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
