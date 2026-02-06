
import React, { useEffect, useState } from 'react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onLogoClick: () => void;
  isHomeView: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode, onLogoClick, isHomeView }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    const navigateAndScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 100; // Account for fixed navbar
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };

    if (!isHomeView) {
      onLogoClick(); // Switch back to home view
      // Wait for the home view components to mount before scrolling
      setTimeout(navigateAndScroll, 100);
    } else {
      navigateAndScroll();
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 transition-all duration-1000 ${scrolled ? 'py-4 bg-paper/95 dark:bg-ink/95 border-b border-primary/20 backdrop-blur-sm' : ''}`}>
      <div className="flex items-center gap-4">
        <button 
          onClick={(e) => { e.preventDefault(); onLogoClick(); window.scrollTo({top: 0, behavior: 'smooth'}); }}
          className="flex items-center gap-3 group hover-trigger appearance-none bg-transparent border-none p-0"
        >
          <div className="w-8 h-8 bg-ink dark:bg-paper flex items-center justify-center transition-all duration-500 group-hover:bg-primary">
            <span className="font-sans font-black text-xs text-paper dark:text-ink">CA</span>
          </div>
          <span className="font-sans font-extrabold text-xl tracking-tighter transition-all duration-500 hover:text-primary uppercase">
            Charvi Ahuja
          </span>
        </button>
        <div className="hidden lg:block w-8 h-[1px] bg-primary/30 ml-4"></div>
        <span className="hidden lg:block text-[9px] font-bold tracking-[0.3em] uppercase opacity-40">Archive_26</span>
      </div>
      
      <div className="flex items-center gap-12">
        <ul className="hidden md:flex items-center gap-10 text-[10px] font-black tracking-[0.3em] uppercase">
          <li>
            <a href="#work" onClick={(e) => handleNavClick(e, 'work')} className="hover-trigger transition-all hover:text-primary">Work</a>
          </li>
          <li>
            <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className="hover-trigger transition-all hover:text-primary">Skills</a>
          </li>
          <li>
            <a href="#connect" onClick={(e) => handleNavClick(e, 'connect')} className="hover-trigger transition-all hover:text-primary">Connect</a>
          </li>
        </ul>
        
        <button 
          onClick={toggleDarkMode}
          aria-label="Toggle Dark Mode"
          className="relative group hover-trigger p-3 border border-ink/10 dark:border-paper/10 overflow-hidden flex items-center justify-center"
        >
          <span className="relative z-10 transition-colors group-hover:text-paper dark:group-hover:text-ink">
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </span>
          <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
