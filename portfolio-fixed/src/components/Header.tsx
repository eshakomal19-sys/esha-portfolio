import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const menuItems = [
    { label: 'About', target: 'about' },
    { label: 'Projects', target: 'projects' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 select-none ${
          isScrolled 
            ? 'bg-brand-cream/85 backdrop-blur-md border-b border-brand-border/50 py-4 shadow-sm' 
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <button
            onClick={() => scrollToSection('hero')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-charcoal hover:opacity-80 transition-opacity cursor-pointer group"
          >
            Esha <span className="text-brand-accent group-hover:text-brand-charcoal transition-colors">Sattar</span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.target)}
                className="font-sans text-xs uppercase tracking-widest font-semibold text-brand-charcoal hover:text-brand-accent transition-colors duration-300 relative py-1.5 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 bg-brand-charcoal text-brand-cream hover:bg-brand-muted hover:scale-[1.03] text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer"
            >
              Inquire
            </button>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-charcoal hover:text-brand-accent transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu Overlap */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[60px] bg-brand-cream/95 backdrop-blur-lg border-b border-brand-border z-30 py-8 px-6 md:hidden shadow-xl"
          >
            <nav className="flex flex-col gap-6">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.target)}
                  className="font-display text-lg font-bold text-left text-brand-charcoal hover:text-brand-accent transition-colors py-2.5 border-b border-brand-border/40"
                >
                  {item.label}
                </button>
              ))}
              
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full text-center px-6 py-4 bg-brand-charcoal text-white hover:bg-brand-muted text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer"
              >
                Inquire Proposal
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
