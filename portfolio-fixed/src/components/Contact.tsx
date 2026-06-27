import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { Mail, ArrowRight, Instagram, Linkedin, Bookmark, FileText, Check, Download, AlertCircle, X } from 'lucide-react';
// @ts-ignore
import resumeImage from '../assets/images/Esha_Resume.png';
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [showResumePreview, setShowResumePreview] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!formData.name || !formData.email || !formData.message) {
    setFormStatus('error');
    setTimeout(() => setFormStatus('idle'), 4000);
    return;
  }

  setFormStatus('submitting');

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: '3505c975-9a49-4eaa-96f7-65c392969b2f',
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    });

    const result = await response.json();

    if (result.success) {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setFormStatus('error');
    }
  } catch (error) {
    setFormStatus('error');
  }

  setTimeout(() => setFormStatus('idle'), 4000);
};
const handleDownloadResume = () => {
  const link = document.createElement('a');
  link.href = resumeImage;
  link.download = 'Esha_Sattar_Resume.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (
    <section 
      id="contact" 
      className="py-24 md:py-32 bg-brand-cream border-t border-brand-border/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Column 1: Contact Meta details (Fades in from left) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-12"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-accent mb-2">03 / Consultation & Bookings</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brand-charcoal mb-6">
                Let's construct something lasting.
              </h2>
              <p className="font-sans text-brand-muted text-base leading-relaxed font-light whitespace-pre-line">
                Launching a brand or working on your next creative project?
                {"\n"}From strategic brand identities and refined stationery to compelling book covers and digital visuals, I craft designs that communicate with clarity and impact.
                {"\n"}Currently accepting bookings.
              </p>
            </div>

            {/* Email Contact Line */}
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-[0.2em] block font-semibold">Direct Channels</span>
              <a 
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-3 font-sans text-lg md:text-xl font-medium text-brand-charcoal hover:text-brand-accent transition-colors duration-300 w-fit"
              >
                <div className="p-2 border border-brand-accent/25 rounded-full group-hover:border-brand-accent transition-colors">
                  <Mail size={16} />
                </div>
                {PERSONAL_INFO.email}
              </a>
              <p className="font-mono text-xs text-brand-muted pl-12">{PERSONAL_INFO.location}</p>
            </div>

            {/* Downloader Resume & PDF */}
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-[0.2em] block font-semibold">Credentials</span>
              <div className="flex flex-row gap-4">
               <a
                 href="https://drive.google.com/file/d/1Y8SiUqfejdvyFDJDJ8ml1ngWcbP9vOJI/view?usp=sharing"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group flex items-center gap-2 bg-brand-cream border border-brand-charcoal hover:bg-brand-charcoal hover:text-brand-cream px-6 py-3.5 text-xs uppercase font-semibold tracking-wider transition-all duration-300 rounded-none w-fit"
               >
                 <Download size={14} />
                 Download Resume
               </a>
                <button
                  onClick={() => setShowResumePreview(true)}
                  className="flex items-center gap-2 hover:text-brand-accent px-4 text-xs uppercase font-semibold tracking-wider transition-all duration-300 rounded-none text-brand-charcoal"
                >
                  <FileText size={14} />
                  Quick View
                </button>
              </div>
            </div>

            {/* Social Media Anchors */}
            <div className="space-y-4 border-t border-brand-border/60 pt-8">
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-[0.2em] block font-semibold">Studio Boards</span>
              <div className="flex flex-row items-center gap-4">
                <a 
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 text-xs font-sans font-semibold tracking-wider text-brand-charcoal hover:text-brand-accent uppercase transition-colors duration-350"
                >
                  <Instagram size={14} />
                  Instagram
                </a>
                <span className="text-brand-border">•</span>
                <a 
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 text-xs font-sans font-semibold tracking-wider text-brand-charcoal hover:text-brand-accent uppercase transition-colors duration-350"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              </div>
            </div>

          </motion.div>

          {/* Column 2: Elegant Contact Form (Fades in from right) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-brand-peach/50 border border-brand-border p-8 md:p-12"
          >
            <h3 className="font-display text-2xl font-bold text-brand-charcoal tracking-tight mb-8">
              Submit an Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-wider text-brand-accentBlock font-semibold">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="E.g. Alexander Cole"
                    className="w-full bg-brand-cream border border-brand-border/80 focus:border-brand-accent focus:outline-none px-4 py-3 text-sm font-sans tracking-wide text-brand-charcoal rounded-none transition-all duration-300"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-wider text-brand-accentBlock font-semibold">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E.g. alex@studio.com"
                    className="w-full bg-brand-cream border border-brand-border/80 focus:border-brand-accent focus:outline-none px-4 py-3 text-sm font-sans tracking-wide text-brand-charcoal rounded-none transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-wider text-brand-accentBlock font-semibold">Project Narrative Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="E.g. Visual Rebrand Request"
                  className="w-full bg-brand-cream border border-brand-border/80 focus:border-brand-accent focus:outline-none px-4 py-3 text-sm font-sans tracking-wide text-brand-charcoal rounded-none transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-wider text-brand-accentBlock font-semibold">Message & Brief Summary *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Outline your project requirements, scope, timeline, and goals..."
                  className="w-full bg-brand-cream border border-brand-border/80 focus:border-brand-accent focus:outline-none px-4 py-3 text-sm font-sans tracking-wide text-brand-charcoal rounded-none transition-all duration-300"
                  required
                />
              </div>

              {/* Message status notices */}
              <AnimatePresence>
                {formStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 flex items-start gap-3 rounded"
                  >
                    <Check size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-sm font-semibold">Enquiry sent successfully</p>
                      <p className="font-sans text-xs opacity-90 mt-0.5">Thank you, Esha will review your brief and respond within 48 business hours.</p>
                    </div>
                  </motion.div>
                )}

                {formStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-rose-50 border border-rose-200 text-rose-800 p-4 flex items-start gap-3 rounded"
                  >
                    <AlertCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-sm font-semibold">Verification Failed</p>
                      <p className="font-sans text-xs opacity-90 mt-0.5">Please ensure all required fields (*) are completed properly before sending.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                id="contact-form-submit"
                disabled={formStatus === 'submitting'}
                className="group flex items-center justify-center gap-2 w-full px-8 py-4 bg-brand-charcoal text-brand-cream hover:bg-brand-muted disabled:bg-brand-muted/70 transition-all duration-300 font-sans text-xs uppercase font-bold tracking-widest rounded-none mt-2 cursor-pointer"
              >
                {formStatus === 'submitting' ? 'Transmitting brief...' : (
                  <>
                    Submit Narrative Enquiry 
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>
      </div>

      {/* QUICK VIEW RESUME PREVIEW POPUP */}
      <AnimatePresence>
        {showResumePreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResumePreview(false)}
              className="absolute inset-0 bg-brand-charcoal"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-brand-cream border border-brand-border p-8 md:p-12 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowResumePreview(false)}
                className="absolute top-6 right-6 p-2 hover:bg-brand-rose rounded-full transition-colors text-brand-charcoal"
              >
                <X size={18} />
              </button>

              {/* Title & Badge */}
              <div className="border-b border-brand-border pb-6 mb-8 text-left">
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-accent bg-brand-peach px-2.5 py-1">Interactive Resume</span>
                <h3 className="font-display text-3xl font-bold tracking-tight text-brand-charcoal mt-4">
                  Esha Sattar
                </h3>
                <p className="font-sans text-xs text-brand-muted uppercase tracking-widest mt-1">Independent Graphic Designer</p>
              </div>

              {/* Simulated Resume Section Detail */}
              <div className="space-y-8 text-left">
                <div className="space-y-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-brand-accent font-bold">Profile Summary</h4>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">
                    Detail-oriented graphic designer with Computer Science background focused on crafting thoughtful visual identities, compelling brand experiences, and impactful digital designs. Skilled in blending creativity, strategy, and precision to create visuals that communicate with clarity and purpose.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-brand-accent font-bold">Studio Milestones</h4>
                  <div className="space-y-4">
                    <div className="border-l border-brand-accent/30 pl-4">
                      <div className="flex justify-between items-baseline flex-wrap gap-2">
                        <h5 className="font-sans text-sm font-semibold text-brand-charcoal">Freelance Graphic Designer</h5>
                        <span className="font-mono text-[10px] text-brand-muted">2024 — Present</span>
                      </div>
                      <p className="font-sans text-xs text-brand-muted mt-1">Creating brand identities, social media visuals, book covers, journals, planners and marketing materials for diverse creative projects.</p>
                    </div>
                    
                    <div className="border-l border-brand-accent/30 pl-4">
                      <div className="flex justify-between items-baseline flex-wrap gap-2">
                        <h5 className="font-sans text-sm font-semibold text-brand-charcoal">Brand Identity & Visual Designer</h5>
                        <span className="font-mono text-[10px] text-brand-muted">2025 — Present</span>
                      </div>
                      <p className="font-sans text-xs text-brand-muted mt-1">Developing brand kits, stationery systems, and visual assets that help businesses establish strong and memorable identities.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-brand-accent font-bold">Academic Background</h4>
                  <div className="border-l border-brand-accent/30 pl-4 flex justify-between items-baseline flex-wrap gap-2">
                    <div>
                      <h5 className="font-sans text-sm font-semibold text-brand-charcoal">Bachelor’s in Computer Science</h5>
                      <p className="font-sans text-xs text-brand-muted mt-1">Building a strong foundation in logic, structure, and problem-solving that enhances my design process</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-brand-accent font-bold">DESIGN TOOLS</h4>
                  <p className="font-sans text-xs text-brand-charcoal leading-relaxed font-medium">
                    Adobe Photoshop, Adobe Illustrator, Canva, Figma
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-brand-accent font-bold">SPECIALITIES</h4>
                  <p className="font-sans text-xs text-brand-charcoal leading-relaxed font-medium">
                    Logos • Brand Identity • Brand Kits • Stationery Design • Brand Stationary • Journals • Planners • Diaries • Flyers • Book Cover Design • Social Media Design • Typography
                  </p>
                </div>
              </div>

              {/* Action Buttons in Preview */}
              <div className="flex gap-4 border-t border-brand-border pt-6 mt-8">
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center gap-2 bg-brand-charcoal text-white hover:bg-brand-muted px-6 py-3 text-xs uppercase font-semibold tracking-wider transition-all duration-300 rounded-none cursor-pointer"
                >
                  <Download size={13} />
                  Download PDF Resume
                </button>
                <button
                  onClick={() => setShowResumePreview(false)}
                  className="px-6 py-3 border border-brand-border hover:bg-brand-rose px-6 text-xs uppercase font-semibold tracking-wider transition-all duration-300 rounded-none text-brand-charcoal cursor-pointer"
                >
                  Close Preview
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
