
import React, { useState } from 'react';
import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "loom-study",
    index: "01",
    title: "The Loom Study",
    category: "Typography",
    description: "A rhythmic exploration of hand-loom geometry translated into a generative identity system.",
    longDescription: "The Loom Study is an experimental typographic project that bridges the gap between traditional textile weaving and modern generative design. By analyzing the mathematical patterns found in traditional Indian looms, we developed a variable typeface that shifts its weight and width based on grid-based 'weaving' parameters.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
    color: "#FF3E00",
    process: [
      { image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200", caption: "Initial sketches exploring geometric intersections." },
      { image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=1200", caption: "Grid systems derived from loom mechanics." },
      { image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1200", caption: "Testing variable font interpolation." }
    ]
  },
  {
    id: "void-identity",
    index: "02",
    title: "Void Identity",
    category: "Motion",
    description: "Visualizing silence through subtractive design and weightless motion principles.",
    longDescription: "Void is a conceptual brand identity for a contemporary art space focused on minimalism. The design language uses negative space as a primary communicative tool. The motion design focuses on 'weightless' transitions, where elements emerge from nothingness and dissolve back into the canvas.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    color: "#D4E157",
    process: [
      { image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200", caption: "Atmospheric research and texture mapping." },
      { image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200", caption: "Motion studies in easing and timing." }
    ]
  },
  {
    id: "system-24",
    index: "03",
    title: "System 24",
    category: "UX/UI",
    description: "A high-precision interface designed for complex creative workflows and technical mastery.",
    longDescription: "System 24 is a comprehensive design system for a high-performance creative tool. It emphasizes clarity, density, and modularity. Every pixel was scrutinized to ensure that the interface supports, rather than distracts from, the creative process of the user.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200",
    color: "#121212",
    process: [
      { image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1200", caption: "Information architecture mapping." },
      { image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=1200", caption: "Component library and state management." }
    ]
  },
  {
    id: "eco-pack",
    index: "04",
    title: "Eco Pack",
    category: "Packaging",
    description: "Sustainable packaging architecture using modular bio-composites.",
    longDescription: "Eco Pack challenges the industry standard of disposable packaging. By utilizing mushroom-based bio-materials, we created a modular system that can be reused or safely composted. The graphic design uses soy-based inks and minimal surface coverage to ensure maximum recyclability.",
    image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&q=80&w=1200",
    color: "#D4E157",
    process: [
      { image: "https://images.unsplash.com/photo-1512418490979-92798cec1380?auto=format&fit=crop&q=80&w=1200", caption: "Material sourcing and structural testing." }
    ]
  }
];

const categories = ['All', 'Typography', 'Branding', 'Motion', 'UX/UI', 'Packaging'];

interface ProjectSectionProps {
  onProjectClick: (id: string) => void;
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ onProjectClick }) => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="work" className="py-64 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="flex items-baseline gap-12">
            <h2 className="text-[12px] font-black tracking-[0.8em] uppercase text-primary">Selected_Works</h2>
            <div className="hidden md:block w-32 h-[1px] bg-primary/10"></div>
          </div>
          
          <div className="flex flex-wrap gap-4 font-black text-[9px] tracking-widest uppercase">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 border-2 transition-all duration-500 hover-trigger ${filter === cat ? 'bg-primary border-primary text-paper' : 'border-ink/10 dark:border-paper/10 opacity-40 hover:opacity-100 hover:border-primary'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-[20vh]">
          {filteredProjects.map((proj, idx) => (
            <div 
              key={proj.id} 
              className={`group hover-trigger grid lg:grid-cols-12 gap-12 items-center cursor-none`}
              onClick={() => onProjectClick(proj.id)}
            >
              <div className={`lg:col-span-8 ${idx % 2 !== 0 ? 'lg:order-last' : ''}`}>
                <div className="relative offset-border">
                  <div className="overflow-hidden aspect-[16/9] bg-ink/5 dark:bg-paper/5">
                    <img 
                      src={proj.image} 
                      alt={proj.title} 
                      className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                  <span className="absolute -top-10 -left-10 text-[6vw] font-sans font-black text-primary/10 select-none group-hover:text-primary transition-colors">{proj.index}</span>
                </div>
              </div>
              
              <div className="lg:col-span-4 space-y-8">
                <div className="space-y-2">
                  <div className="text-[10px] font-black tracking-[0.3em] uppercase text-primary">
                    {proj.category}
                  </div>
                  <h3 className="text-6xl font-sans font-extrabold tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">
                    {proj.title}
                  </h3>
                </div>
                <p className="text-lg font-medium opacity-60 leading-snug">
                  {proj.description}
                </p>
                <div className="flex items-center gap-4 text-[10px] font-black tracking-widest uppercase border-b-2 border-accent pb-2 group-hover:border-primary transition-all inline-block">
                  View Case Study <span className="text-primary">→</span>
                </div>
              </div>
            </div>
          ))}
          {filteredProjects.length === 0 && (
            <div className="py-24 text-center">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-20">Archive_Not_Found_In_Category</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
