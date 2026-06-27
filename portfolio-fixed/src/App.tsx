import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal selection:bg-brand-accent/20 selection:text-brand-charcoal overflow-x-hidden pt-12 md:pt-0">
      
      {/* Premium Navigation Header sticky */}
      <Header />

      {/* Main Dynamic Storytelling Blocks */}
      <main className="w-full flex flex-col">
        {/* Section 1: Hero Top */}
        <Hero 
          onProjectsClick={() => handleScrollToSection('projects')}
          onContactClick={() => handleScrollToSection('contact')}
        />

        {/* Section 2: About Me */}
        <About />

        {/* Section 3: Project Cases */}
        <Projects />

        {/* Section 4: Contact Form Grid */}
        <Contact />
      </main>

      {/* Footer credits layout */}
      <Footer />

    </div>
  );
}
