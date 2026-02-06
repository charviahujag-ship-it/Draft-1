
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import SkillsGrid from './components/SkillsGrid';
import ContactForm from './components/ContactForm';
import ProjectDetail from './components/ProjectDetail';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState<{ type: 'home' | 'project'; id?: string }>({ type: 'home' });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const navigateToProject = (id: string) => {
    setCurrentView({ type: 'project', id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentView({ type: 'home' });
  };

  const isHomeView = currentView.type === 'home';

  return (
    <div className="min-h-screen font-sans overflow-x-hidden selection:bg-primary selection:text-paper bg-paper dark:bg-ink text-ink dark:text-paper transition-colors duration-1000">
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        onLogoClick={navigateToHome} 
        isHomeView={isHomeView}
      />
      
      {currentView.type === 'project' && currentView.id ? (
        <ProjectDetail projectId={currentView.id} onBack={navigateToHome} />
      ) : (
        <main>
          <Hero />
          <ProjectSection onProjectClick={navigateToProject} />
          <SkillsGrid />
          <section id="connect" className="py-64 px-6 md:px-12 lg:px-24">
            <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-24">
              <div className="lg:col-span-5 flex flex-col justify-between">
                 <div className="space-y-12">
                    <h2 className="text-[12px] font-black tracking-[1em] uppercase text-primary">Connect</h2>
                    <div className="text-8xl md:text-[10vw] font-sans font-extrabold tracking-tighter leading-[0.8] uppercase">
                      Hire<br />
                      <span className="text-accent stroke-primary stroke-1">the</span><br />
                      Mind.
                    </div>
                 </div>
                 
                 <div className="flex flex-col gap-8 pt-24">
                   <a href="mailto:charvi.ahujag@gmail.com" className="hover-trigger text-2xl md:text-5xl font-sans font-extrabold tracking-tight hover:text-primary transition-colors uppercase italic font-display">
                     charvi.ahujag@gmail.com
                   </a>
                   <div className="flex gap-12 font-black text-[10px] tracking-widest uppercase opacity-40">
                     {['Ig', 'Li', 'Be'].map(s => (
                       <a key={s} href="#" className="hover:text-primary transition-colors underline underline-offset-4">{s}</a>
                     ))}
                   </div>
                 </div>
              </div>

              <div className="lg:col-span-7 pt-24 lg:pt-0">
                 <div className="relative offset-border bg-paper dark:bg-ink p-8 md:p-16 border border-ink/5 dark:border-paper/5">
                   <ContactForm />
                 </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="py-24 px-6 md:px-12 bg-primary text-paper">
        <div className="max-w-[1600px] mx-auto grid md:grid-cols-4 gap-12 items-center text-[10px] font-black tracking-[0.5em] uppercase">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 border-2 border-paper flex items-center justify-center font-black">CA</div>
            <span>© 2026 Archive</span>
          </div>
          <span className="text-center md:text-left">Design_Systems</span>
          <span className="hidden lg:block text-center">Delhi_India</span>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-right hover:text-accent transition-colors cursor-none"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
