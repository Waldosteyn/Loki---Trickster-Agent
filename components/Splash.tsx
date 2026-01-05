
import React, { useEffect, useState } from 'react';
import { Shield, ChevronsRight } from 'lucide-react';

export const Splash: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    setOpacity(1);
    const fadeOutTimer = setTimeout(() => {
      setOpacity(0);
      const finishTimer = setTimeout(onFinish, 800);
      return () => clearTimeout(finishTimer);
    }, 2200);
    return () => clearTimeout(fadeOutTimer);
  }, [onFinish]);

  return (
    <div 
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-700 ease-in-out"
      style={{ opacity }}
    >
      <div className="relative mb-8 flex items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500/20"></div>
        <div className="relative bg-slate-900 p-8 rounded-full border-2 border-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
          <Shield size={64} className="text-emerald-500" />
        </div>
      </div>
      
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tighter text-emerald-400 mb-2 font-mono uppercase">
          Loki
        </h1>
        <p className="text-xl text-emerald-100/60 font-light tracking-widest uppercase">
          The Trickster Agent
        </p>
        <div className="mt-8 flex gap-1 justify-center">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i} 
              className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" 
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>

      <button 
        onClick={onFinish}
        className="absolute bottom-20 flex items-center gap-2 text-emerald-500/40 hover:text-emerald-500 transition-colors font-mono text-[10px] tracking-widest uppercase group"
      >
        Skip Initialization
        <ChevronsRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </button>

      <div className="absolute bottom-12 text-slate-500 text-[10px] font-mono tracking-widest">
        AURA DECEPTION MODULE V2.0.4 - READY
      </div>
    </div>
  );
};
