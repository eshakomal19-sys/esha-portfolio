import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  return (
    <section 
      id="about" 
      className="py-24 md:py-32 bg-brand-cream border-t border-brand-border/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Section Heading */}
        <div className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-accent mb-2">01 / Curated Mindset</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brand-charcoal">
              About me
            </h2>
          </motion.div>
        </div>

        {/* Two Column Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 lg:gap-24 items-center">
          
          {/* Column 1: Portrait Image (Fades in from left) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-1 md:col-span-5 relative group"
          >
            {/* Elegant double-border decorative layout */}
            <div className="absolute -inset-2 border border-brand-accent/20 translate-x-3 translate-y-3 transition-transform duration-700 group-hover:translate-x-1 group-hover:translate-y-1" />
            
            <div className="aspect-[3/4] overflow-hidden bg-brand-peach border border-brand-border">
              <img
                src={PERSONAL_INFO.profileImage}
                alt="Portrait of Esha Sattar - Graphic Designer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Column 2: Bio & Skills (Fades in from right) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-1 md:col-span-7 flex flex-col justify-center"
          >
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider mb-2 font-medium">
              Esha Sattar — {PERSONAL_INFO.location}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-brand-charcoal tracking-tight mb-6 leading-tight">
              Where ideas become identity.
            </h3>
            
            <p className="font-sans text-brand-muted text-base md:text-lg leading-relaxed mb-10 font-light">
              {PERSONAL_INFO.bio}
            </p>

            <div className="w-full border-t border-brand-border/60 pt-8">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-muted mb-4 font-semibold">
                Expertise & Toolkit
              </h4>
              
              {/* Skills Tags: Rounded Pill Elements in Soft Pastel colors */}
              <div className="flex flex-wrap gap-2 md:gap-3">
                {PERSONAL_INFO.skills.map((skill, index) => {
                  // Loop background palettes for dynamic soft color aesthetic
                  const palettes = [
                    'bg-brand-rose text-brand-charcoal hover:bg-brand-accent/20',
                    'bg-brand-peach text-brand-charcoal hover:bg-brand-accent/20',
                    'bg-brand-blush text-brand-charcoal hover:bg-brand-accent/20',
                  ];
                  const styleClass = palettes[index % palettes.length];
                  
                  return (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      whileHover={{ y: -2 }}
                      className={`inline-block px-4 py-2 text-xs font-sans font-medium tracking-wide rounded-full border border-brand-accent/10 cursor-default transition-all duration-300 ${styleClass}`}
                    >
                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
