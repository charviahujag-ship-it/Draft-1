import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // Small delay to ensure the mount is clean before triggering the animation
    const timer = setTimeout(() => setRevealed(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={`min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-48 pb-24 transition-all duration-1000 ${revealed ? 'revealed' : ''}`}>
      <div className="max-w-[1600px] w-full grid grid-cols-12 gap-y-0 gap-x-6 md:gap-x-12 relative">
        
        {/* Name Anchor */}
        <div className="col-span-12 lg:col-span-12 mb-12 md:mb-16">
          <div className="reveal-container py-2">
            <span className="reveal-item block text-[10px] font-black tracking-[0.5em] uppercase opacity-40">
              Charvi Ahuja — Portfolio / Archive
            </span>
          </div>
        </div>

        {/* Primary Typographic Composition */}
        <div className="col-span-12 flex flex-col gap-0 uppercase font-sans font-extrabold select-none">
          
          {/* Line 1: Precision */}
          <div className="reveal-container flex items-baseline py-[8vw] -mt-[8vw]">
            <span className="reveal-item text-[11vw] md:text-[13vw] lg:text-[11vw] leading-[0.9] tracking-tighter typo-hover inline-block">
              Precision
            </span>
            <span className="hidden lg:block reveal-item ml-auto text-[9px] font-mono opacity-20 tracking-widest text-right max-w-[220px] normal-case font-bold leading-relaxed">
              Systems designed with surgical intent. <br/>Distilled to the essentials.
            </span>
          </div>

          {/* Line 2: meets (Serif Counterpoint) */}
          <div className="reveal-container flex items-baseline justify-start lg:justify-center py-[4vw] -mt-[6vw]">
            <span className="reveal-item font-display italic font-light text-primary lowercase tracking-tight text-[10vw] md:text-[8vw] pr-8 typo-hover leading-[1] inline-block">
              meets
            </span>
            <div className="reveal-item flex-1 h-[1px] bg-ink/10 dark:bg-paper/10 mb-2 hidden md:block"></div>
          </div>

          {/* Line 3: Play (Asymmetric Alignment) */}
          <div className="reveal-container flex justify-end py-[8vw] -mt-[10vw]">
            <span className="reveal-item text-[18vw] md:text-[17vw] lg:text-[15vw] text-accent leading-[0.9] tracking-tighter typo-hover hover:text-primary transition-colors inline-block">
              Play.
            </span>
          </div>
        </div>

        {/* Secondary Info Grid */}
        <div className="col-span-12 mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-5 lg:col-span-4 border-l border-primary/20 pl-6 py-2">
            <div className="reveal-container py-2">
              <p className="reveal-item text-lg md:text-xl font-medium leading-tight opacity-70">
                A multidisciplinary practice focused on distilling complex systems into <span className="text-primary italic font-display">vibrant</span>, motion-led brand identities.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-7 lg:col-span-8 flex flex-col items-end gap-12">
            <div className="reveal-container py-1">
              <div className="reveal-item flex flex-wrap gap-x-12 gap-y-4 justify-end opacity-20 text-[9px] font-black tracking-[0.4em] uppercase">
                <span className="typo-hover-out cursor-default transition-all">Typography</span>
                <span className="typo-hover-out cursor-default transition-all">Branding</span>
                <span className="typo-hover-out cursor-default transition-all">Motion</span>
                <span className="typo-hover-out cursor-default transition-all">Strategy</span>
              </div>
            </div>
            
            <div className="reveal-container py-8 -my-8">
              <button 
                onClick={scrollToWork}
                className="reveal-item group hover-trigger flex items-center gap-6 cursor-none text-right appearance-none bg-transparent border-none p-0 outline-none"
              >
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">Decrypt Portfolio</span>
                  <span className="text-[8px] font-mono opacity-10">SCROLL_INDEX_001</span>
                </div>
                <div className="w-14 h-14 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:scale-110 transition-all duration-700 ease-expo">
                  <span className="text-primary group-hover:text-paper text-sm">↓</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;