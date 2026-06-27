import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onProjectsClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onProjectsClick, onContactClick }: HeroProps) {
  return (
    <section 
      id="hero"
      className="relative w-full h-screen overflow-hidden flex items-center bg-brand-peach select-none"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={PERSONAL_INFO.heroImage}
          alt="Esha Sattar Portfolio Abstract Banner"
          className="w-full h-full object-cover object-center md:object-right opacity-90 transition-opacity duration-1000"
          referrerPolicy="no-referrer"
        />
        {/* Gradients Overlay: Fades into soft opaque brand peach on the left for crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-peach via-brand-peach/85 to-transparent md:via-brand-peach/60 lg:via-brand-peach/40" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-brand-peach to-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col justify-center h-full">
        <div className="max-w-2xl text-left">
          {/* Subtitle Accent */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-brand-accent mb-4 md:mb-6 font-medium"
          >
            {PERSONAL_INFO.title}
          </motion.p>

          {/* Bold typographic display name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight text-brand-charcoal leading-[0.9] mb-8 md:mb-12"
          >
            {PERSONAL_INFO.name}
          </motion.h1>

          {/* Call to Action Buttons Side by Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-row items-center gap-4 flex-wrap"
          >
            <button
              onClick={onProjectsClick}
              id="hero-btn-projects"
              className="px-8 py-4 bg-brand-charcoal text-brand-cream hover:bg-brand-muted hover:scale-[1.02] active:scale-95 transition-all duration-300 font-sans text-sm font-semibold tracking-wider rounded-full uppercase"
            >
              Projects
            </button>

            {/* Pulsing Contact Me button */}
            <motion.button
              onClick={onContactClick}
              id="hero-btn-contact"
              animate={{ 
                scale: [1, 1.04, 1],
                boxShadow: [
                  "0 0 0 0 rgba(195, 139, 125, 0.2)",
                  "0 0 0 8px rgba(195, 139, 125, 0.08)",
                  "0 0 0 0 rgba(195, 139, 125, 0)"
                ]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="px-8 py-4 bg-brand-cream hover:bg-brand-peach border border-brand-accent/40 hover:border-brand-accent text-brand-charcoal transition-all duration-300 font-sans text-sm font-semibold tracking-wider rounded-full uppercase"
            >
              Contact me
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Subtle indicator for scrolling */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-brand-muted/70">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent" />
      </div>
    </section>
  );
}
