import React, { useState } from 'react';
import { projects } from './ProjectSection';
import Lightbox from './Lightbox';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId, onBack }) => {
  const project = projects.find(p => p.id === projectId);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!project) return null;

  return (
    <div className="pt-32 pb-64 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Navigation Header */}
        <div className="mb-24 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="hover-trigger group flex items-center gap-4 text-[10px] font-black tracking-widest uppercase"
          >
            <span className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-paper transition-all duration-500">←</span>
            Back to Archive
          </button>
          <div className="text-[10px] font-black tracking-widest uppercase opacity-40">
            Project_{project.index} / {project.category}
          </div>
        </div>

        {/* Hero Section */}
        <header className="mb-48 grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[10vw] md:text-[12vw] font-sans font-extrabold tracking-tighter uppercase leading-[0.8] mb-12">
              {project.title}
            </h1>
            <div className="relative aspect-[21/9] offset-border overflow-hidden">
              <img 
                src={project.image} 
                className="w-full h-full object-cover" 
                alt={project.title}
              />
            </div>
          </div>
          <div className="lg:col-span-4 space-y-12 pb-4">
            <div className="space-y-4">
               <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-primary">The_Brief</h4>
               <p className="text-2xl font-medium leading-tight opacity-80 italic">
                 {project.description}
               </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-mono opacity-30">ARCHIVE_TIMESTAMP: 2026.04.12</span>
              <span className="text-[9px] font-mono opacity-30">COORDINATES: 28.6139° N, 77.2090° E</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <section className="mb-64 grid lg:grid-cols-12 gap-24">
          <div className="lg:col-span-4">
             <div className="sticky top-40 space-y-12">
               <div className="space-y-4 border-l-4 border-primary pl-6 py-2">
                 <h2 className="text-[12px] font-black tracking-widest uppercase">Overview</h2>
                 <p className="text-sm font-bold opacity-60 leading-relaxed uppercase">
                   Exploring the intersection of mathematical systems and visual intuition.
                 </p>
               </div>
               <div className="grid grid-cols-2 gap-8 text-[9px] font-black tracking-widest uppercase opacity-40">
                 <div>
                   <p className="mb-2 text-primary">Discipline</p>
                   <p className="text-ink dark:text-paper opacity-100">{project.category}</p>
                 </div>
                 <div>
                   <p className="mb-2 text-primary">Year</p>
                   <p className="text-ink dark:text-paper opacity-100">2026</p>
                 </div>
               </div>
             </div>
          </div>

          <div className="lg:col-span-8">
            <div className="prose prose-xl dark:prose-invert max-w-none">
              <p className="text-3xl md:text-4xl font-sans font-bold tracking-tight leading-tight opacity-90 mb-12">
                {project.longDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="space-y-32">
          <div className="flex items-center gap-12">
            <h2 className="text-[12px] font-black tracking-[1em] uppercase text-primary">Process_Log</h2>
            <div className="flex-1 h-[1px] bg-primary/10"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
            {project.process.map((step, idx) => (
              <div 
                key={idx} 
                className="group hover-trigger space-y-6"
                onClick={() => setSelectedImage(step.image)}
              >
                <div className="relative offset-border overflow-hidden aspect-square bg-ink/5 dark:bg-paper/5 cursor-none">
                   <img 
                    src={step.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                    alt={`Process ${idx + 1}`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="w-16 h-16 rounded-full bg-primary text-paper flex items-center justify-center font-black">ZOOM</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-[9px] font-black tracking-widest uppercase opacity-30">P_0{idx + 1}</span>
                  <p className="text-sm font-bold opacity-60 uppercase tracking-tight leading-relaxed">
                    {step.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Navigation */}
        <div className="mt-64 border-t border-primary/20 pt-12 flex items-center justify-between">
           <button 
            onClick={onBack}
            className="hover-trigger text-[10px] font-black tracking-widest uppercase hover:text-primary transition-colors"
           >
             ← Return to Archive
           </button>
           <span className="text-[8px] font-mono opacity-10 uppercase">System_End_of_File</span>
        </div>
      </div>

      {selectedImage && (
        <Lightbox imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  );
};

export default ProjectDetail;