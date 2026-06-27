import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-cream border-t border-brand-border/40 py-12 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left column */}
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-brand-charcoal text-sm tracking-wide">
            {PERSONAL_INFO.name} — Graphic Design
          </p>
          <p className="font-sans text-brand-muted text-xs mt-1 font-light">
            Crafted for pure physical & digital elegance
          </p>
        </div>

        {/* Right column */}
        <div className="text-center sm:text-right font-mono text-[10px] text-brand-accent tracking-wider uppercase font-medium">
          <p>© {currentYear} ALL RIGHTS RESERVED.</p>
          <p className="text-brand-muted/70 mt-1">SIALKOT, PUNJAB, PAKISTAN</p>
        </div>

      </div>
    </footer>
  );
}
