import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-muted text-sm">
          © {new Date().getFullYear()} Nagothu Varshitha. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">GitHub</a>
          <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">LinkedIn</a>
          <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
