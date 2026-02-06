
import React from 'react';

const expertise = [
  { name: 'Typography', detail: 'KERNING / SPATIAL LOGIC', slug: 'TYP' },
  { name: 'Branding', detail: 'VISUAL ECOSYSTEMS', slug: 'BRD' },
  { name: 'Packaging', detail: 'PRODUCT ARCHITECTURE', slug: 'PKG' },
  { name: 'UX / UI', detail: 'INTERFACE SYSTEMS', slug: 'SYS' },
  { name: 'Motion', detail: 'FRAME INTERPOLATION', slug: 'MOV' }
];

const SkillsGrid: React.FC = () => {
  return (
    <section id="skills" className="py-64 px-6 md:px-12 lg:px-24 bg-accent text-ink">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-24">
          
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-12">
              <h2 className="text-[12px] font-black tracking-[0.5em] uppercase opacity-40">Core_Registry</h2>
              <div className="font-sans font-extrabold text-7xl md:text-8xl leading-[0.85] tracking-tighter uppercase">
                The<br />
                Skill<br />
                <span className="text-primary">Set.</span>
              </div>
            </div>
            <div className="hidden lg:block pt-24 border-t border-ink/20">
               <p className="text-sm font-bold opacity-60 max-w-xs leading-relaxed uppercase tracking-tighter">
                Obsessive attention to detail in every visual system created.
               </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col border-t-4 border-ink">
              {expertise.map((skill, idx) => (
                <div 
                  key={idx} 
                  className="group hover-trigger py-12 md:py-16 flex flex-col md:flex-row justify-between items-center border-b-2 border-ink/10 hover:border-ink transition-all px-2 md:px-4 relative overflow-hidden"
                >
                  <div className="flex items-center gap-4 md:gap-12 w-full">
                    <span className="text-[10px] font-black opacity-20 group-hover:opacity-100 group-hover:text-primary transition-all shrink-0">0{idx + 1}</span>
                    <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between overflow-hidden min-w-0">
                      <h4 className="text-[10vw] sm:text-6xl md:text-8xl font-sans font-extrabold tracking-tighter uppercase whitespace-nowrap lg:whitespace-normal">
                        {skill.name}
                      </h4>
                      <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mt-4 md:mt-0 flex items-center gap-4 shrink-0">
                        <span className="bg-ink text-accent px-2 py-1 shrink-0">{skill.slug}</span>
                        <span className="truncate">{skill.detail}</span>
                      </div>
                    </div>
                  </div>
                  {/* Hover visual block */}
                  <div className="absolute right-0 top-0 h-full w-0 bg-primary group-hover:w-2 transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
