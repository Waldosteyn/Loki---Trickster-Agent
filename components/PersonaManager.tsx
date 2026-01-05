
import React, { useState, useEffect } from 'react';
import { User, Shield, Key, History, Mail, Database, Eye, Loader2, Sparkles, X } from 'lucide-react';
import { PERSONAS } from '../constants';
import { PersonaType, Artifact } from '../types';
import { generatePersonaArtifacts } from '../services/geminiService';
import { soundService } from '../services/soundService';

interface Props {
  currentPersona: PersonaType;
  onPersonaChange: (type: PersonaType) => void;
}

export const PersonaManager: React.FC<Props> = ({ currentPersona, onPersonaChange }) => {
  const persona = PERSONAS.find(p => p.id === currentPersona)!;
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);

  const loadArtifacts = async () => {
    setLoading(true);
    soundService.playClick();
    const data = await generatePersonaArtifacts(currentPersona);
    setArtifacts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadArtifacts();
  }, [currentPersona]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Persona Spoofing</h2>
          <p className="text-slate-400">Adopt a digital mask to lure specific types of attackers.</p>
        </div>
        <button 
          onClick={loadArtifacts}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/20 transition-all"
        >
          <Sparkles size={16} />
          Refresh Artifacts
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">Available Masks</h3>
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              onClick={() => onPersonaChange(p.id)}
              className={`w-full p-4 rounded-xl border text-left transition-all flex items-center gap-4 ${
                currentPersona === p.id 
                  ? 'bg-emerald-500/10 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className={`p-2 rounded-full ${currentPersona === p.id ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                <User size={20} />
              </div>
              <div className="truncate">
                <p className="font-bold text-white text-sm">{p.name}</p>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest truncate">{p.role}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-9 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="h-20 bg-gradient-to-r from-emerald-600/10 to-blue-600/10 border-b border-slate-800"></div>
            <div className="p-6 -mt-10">
              <div className="flex items-end gap-6 mb-8">
                <div className="w-20 h-20 bg-slate-800 rounded-2xl border-4 border-slate-900 overflow-hidden flex items-center justify-center relative shadow-xl">
                   <User size={40} className="text-slate-600" />
                   <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
                </div>
                <div className="pb-1">
                  <h3 className="text-xl font-bold text-white">{persona.name}</h3>
                  <p className="text-emerald-500 font-mono text-xs">{persona.role}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                 <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Clearance</p>
                    <p className="text-white font-bold text-xs flex items-center gap-2">
                       <Shield size={12} className="text-emerald-500" />
                       {persona.metadata.clearance}
                    </p>
                 </div>
                 <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Department</p>
                    <p className="text-white font-bold text-xs truncate">
                       {persona.metadata.department}
                    </p>
                 </div>
                 <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-emerald-400 font-bold text-xs flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                       SPOOFING_LIVE
                    </p>
                 </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <h4 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">The Artifact Vault</h4>
                  <span className="text-[9px] text-slate-600 uppercase">Interactive Deception Peek</span>
                </div>
                
                {loading ? (
                  <div className="h-48 flex flex-col items-center justify-center text-slate-600">
                    <Loader2 className="animate-spin mb-4" />
                    <p className="text-xs font-mono">Synthesizing fake history shards...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {artifacts.map((art, idx) => (
                      <button 
                        key={idx}
                        onClick={() => { soundService.playClick(); setSelectedArtifact(art); }}
                        className="p-4 bg-slate-950/50 border border-slate-800 rounded-xl hover:border-emerald-500/50 hover:bg-slate-900 transition-all text-left group"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-emerald-500/10 group-hover:text-emerald-500 transition-colors">
                            {art.type === 'email' && <Mail size={16} />}
                            {art.type === 'history' && <History size={16} />}
                            {art.type === 'credential' && <Key size={16} />}
                          </div>
                          <Eye size={14} className="text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs font-bold text-white mb-1 truncate">{art.title}</p>
                        <p className="text-[9px] text-slate-500 uppercase tracking-tighter">{art.type}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Artifact Peek Modal */}
      {selectedArtifact && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
           <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl animate-in zoom-in duration-200">
              <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <Database size={16} className="text-emerald-500" />
                    <span className="text-xs font-mono font-bold text-white uppercase">{selectedArtifact.type} Artifact Peek</span>
                 </div>
                 <button onClick={() => setSelectedArtifact(null)} className="text-slate-500 hover:text-white transition-colors">
                    <X size={20} />
                 </button>
              </div>
              <div className="p-8 bg-slate-950 font-mono text-sm leading-relaxed overflow-y-auto max-h-[60vh]">
                 <div className="mb-6 flex justify-between items-end border-b border-emerald-500/10 pb-4">
                    <div>
                       <p className="text-[10px] text-slate-500 uppercase">Reference</p>
                       <p className="text-white font-bold">{selectedArtifact.title}</p>
                    </div>
                    <p className="text-[10px] text-emerald-500/40">{selectedArtifact.timestamp}</p>
                 </div>
                 <div className="text-emerald-400/90 whitespace-pre-wrap">
                    {selectedArtifact.content}
                 </div>
                 <div className="mt-12 p-4 bg-emerald-500/5 rounded border border-emerald-500/10 flex items-center gap-4">
                    <Shield size={24} className="text-emerald-500" />
                    <p className="text-[10px] text-slate-400">
                      This data is being actively spoofed. If an attacker exfiltrates this content, 
                      Loki will flag the operation and trace the destination IP.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
