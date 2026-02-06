
import React, { useState } from 'react';

interface LightboxProps {
  imageUrl: string;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ imageUrl, onClose }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-sm p-4 md:p-12 transition-all duration-500 animate-in fade-in">
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 z-[110] hover-trigger group"
      >
        <div className="w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center text-paper group-hover:bg-primary group-hover:border-primary transition-all duration-500">
          ✕
        </div>
      </button>

      <div className="relative w-full h-full flex items-center justify-center overflow-auto cursor-none">
        <div 
          className={`relative transition-transform duration-700 ease-expo ${isZoomed ? 'scale-150' : 'scale-100'}`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <img 
            src={imageUrl} 
            alt="Process Detail" 
            className="max-w-full max-h-[80vh] object-contain shadow-2xl"
          />
          <div className="absolute top-4 left-4 bg-primary text-paper px-3 py-1 text-[8px] font-black tracking-widest uppercase">
            {isZoomed ? 'Click to Shrink' : 'Click to Expand'}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-0 w-full flex justify-center pointer-events-none">
        <span className="text-[9px] font-black tracking-[0.5em] uppercase text-paper/40">Visual_Archive_Viewer_v2.0</span>
      </div>
    </div>
  );
};

export default Lightbox;
