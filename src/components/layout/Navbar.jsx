import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { socials } from '../../data/socials';

const navLinks = [
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'contact', label: 'CONTACT' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll for header background styling
  useEffect(() => {
    let scrolled = false;
    const handleScroll = () => {
      const isOverThreshold = window.scrollY > 50;
      if (isOverThreshold !== scrolled) {
        scrolled = isOverThreshold;
        setIsScrolled(isOverThreshold);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor active viewport section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the mid-viewport
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${
          isScrolled 
            ? 'bg-bg-elevated/70 backdrop-blur-md border-b border-line/10 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#hero" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-heading text-xl font-bold tracking-tight text-text-primary hover:text-accent transition-colors"
          >
            PSP<span className="text-accent">.</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-wider">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.id} className="relative">
                  <a 
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`hover:text-text-primary transition-colors py-2 flex items-center gap-1.5 ${
                      activeSection === link.id ? 'text-accent' : 'text-text-secondary'
                    }`}
                  >
                    {activeSection === link.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block animate-pulse" />
                    )}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            
            <span className="w-[1px] h-4 bg-line" />

            <a 
              href={socials.resume} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-accent hover:text-text-primary transition-colors py-1 px-3 border border-accent/20 hover:border-accent rounded-full"
            >
              RESUME <ArrowUpRight size={13} />
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button 
            className="lg:hidden text-text-primary focus:outline-none p-1 z-[1001]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[990] bg-bg flex flex-col justify-between p-8 pt-32 lg:hidden"
          >
            {/* Oversized Menu Links */}
            <nav className="flex flex-col gap-6 select-none my-auto">
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}
                  key={link.id}
                >
                  <a 
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`font-display text-5xl tracking-tight flex items-baseline gap-4 leading-none uppercase ${
                      activeSection === link.id ? 'text-accent' : 'text-text-primary'
                    }`}
                  >
                    <span className="font-mono text-sm text-text-secondary">0{idx + 1}</span>
                    {link.label}
                  </a>
                </motion.div>
              ))}
            </nav>

            {/* Footer inside mobile menu */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-6 border-t border-line/10 pt-8"
            >
              <div className="flex justify-between items-center">
                <a 
                  href={socials.resume} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider"
                >
                  DOWNLOAD RESUME <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">
                PSP. © 2026 BHOPAL, INDIA
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
