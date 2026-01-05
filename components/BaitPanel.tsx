
import React, { useState } from 'react';
import { Folder, File, Plus, Check, Loader2, RefreshCw, Eye, Target, Zap, Trash2, Wand2, X, Radio } from 'lucide-react';
import { generateMischiefFiles } from '../services/geminiService';
import { PersonaType, BaitFile } from '../types';
import { soundService } from '../services/soundService';
import { TRAP_TEMPLATES } from '../constants';

interface Props {
  persona: PersonaType;
  onTriggerAlert: (title: string, message: string, type: 'TRAP_TRIGGERED' | 'SYSTEM_ILLUSION' | 'INTRUSION_DETECTED') => void;
}

export const BaitPanel: React.FC<Props> = ({ persona, onTriggerAlert }) => {
  const [loading, setLoading] = useState(false);
  const [baitFiles, setBaitFiles] = useState<BaitFile[]>([]);
  const [deploying, setDeploying] = useState(false);
  const [deploymentProgress, setDeploymentProgress] = useState(0);
  const [customConcept, setCustomConcept] = useState('');
  const [previewFile, setPreviewFile] = useState<{name: string, content: string} | null>(null);

  const fetchBait = async (concept?: string) => {
    soundService.playClick();
    setLoading(true);
    try {
      const files = await generateMischiefFiles(persona, concept);
      setBaitFiles(files.map((f: any, i: number) => ({ 
        ...f, 
        id: `bait-${i}-${Date.now()}`, 
        deployed: false,
        children: f.children?.map((c: any, ci: number) => ({
          ...c,
          id: `child-${i}-${ci}-${Date.now()}`,
          deployed: false
        }))
      })));
    } catch (e) {
      onTriggerAlert("Synthesis Failed", "Loki core encountered an error while architecting the document tree.", "SYSTEM_ILLUSION");
    } finally {
      setLoading(false);
    }
  };

  const addManualTrap = (template: { name: string, type: string }) => {
    soundService.playClick();
    const childId = `manual-child-${Date.now()}`;
    const newChild = { id: childId, name: template.name, type: 'file' as any, deployed: false, content: "// MOCKED_DATA_SHARD_ACTIVE\n// ENCRYPTED_SEED: " + Math.random().toString(36).substring(7) };
    
    setBaitFiles(prev => {
      const existingInjected = prev.find(p => p.name === "Injected_Traps");
      if (existingInjected) {
        return prev.map(p => p.name === "Injected_Traps" 
          ? { ...p, deployed: false, children: [...(p.children || []), newChild] }
          : p
        );
      }
      return [...prev, {
        id: `manual-${Date.now()}`,
        name: "Injected_Traps",
        type: 'folder',
        deployed: false,
        children: [newChild]
      }];
    });
  };

  const clearTree = () => {
    soundService.playClick();
    setBaitFiles([]);
  };

  const handleDeploy = () => {
    soundService.playSuccess();
    setDeploying(true);
    setDeploymentProgress(0);
    
    const interval = setInterval(() => {
      setDeploymentProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setBaitFiles(prevFiles => prevFiles.map(f => ({ 
            ...f, 
            deployed: true,
            children: f.children?.map(c => ({ ...c, deployed: true }))
          })));
          setDeploying(false);
          onTriggerAlert(
            "Honeypot Network Armed",
            `Multi-layered mischief files for ${persona} persona have been synchronized and projected to global entry points.`,
            "SYSTEM_ILLUSION"
          );
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleFileClick = (file: any) => {
    soundService.playTyping();
    setPreviewFile({ name: file.name, content: file.content || "/* ACCESS_DENIED_BY_LOKI::SPOOFED_STREAM_ACTIVE */" });
    if (file.deployed) {
      onTriggerAlert(
        "Mischief File Accessed",
        `Unauthorized read attempt on armed decoy asset: "${file.name}" detected. Tracking destination IP...`,
        "TRAP_TRIGGERED"
      );
    }
  };

  const isAnyDeployed = baitFiles.some(f => f.deployed);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Mischief File Deployment</h2>
          <p className="text-slate-400 text-sm">Plant high-value deceptive assets for specific intrusion scenarios.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={clearTree}
            className="flex items-center gap-2 bg-slate-800 hover:bg-red-900/40 text-slate-400 hover:text-red-400 px-4 py-2 rounded-lg transition-all border border-slate-700 text-sm"
          >
            <Trash2 size={16} />
            Purge Tree
          </button>
          <button 
            onClick={() => fetchBait()}
            disabled={loading}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(16,185,129,0.2)] text-sm"
          >
            {loading ? <Loader2 className="animate-spin" size={16} /> : <RefreshCw size={16} />}
            AI Synthesis
          </button>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/10"></div>
        <div className="flex flex-col md:flex-row items-center gap-4 relative z-10">
          <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-500">
             <Wand2 size={24} />
          </div>
          <div className="flex-1">
             <h4 className="text-sm font-bold text-white uppercase tracking-tight">Lure Crafter Lab</h4>
             <p className="text-[10px] text-slate-500 font-mono">Specify scenario parameters for custom honeypot synthesis.</p>
          </div>
          <div className="w-full md:w-auto flex gap-2">
            <input 
              type="text" 
              value={customConcept}
              onChange={(e) => setCustomConcept(e.target.value)}
              placeholder="e.g. 'Stolen JWT Secrets' or 'Biometric Data'..."
              className="flex-1 md:w-80 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-xs text-emerald-400 focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700"
            />
            <button 
              onClick={() => fetchBait(customConcept)}
              disabled={loading || !customConcept}
              className="bg-emerald-500 text-slate-950 px-4 py-2 rounded-lg font-bold text-xs hover:bg-emerald-400 transition-all disabled:opacity-30 flex items-center gap-2 uppercase"
            >
              {loading ? <Loader2 className="animate-spin" size={14} /> : <Target size={14} />}
              Craft
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 space-y-4">
           <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Zap size={12} />
                 Quick Inject
              </h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                 {TRAP_TEMPLATES.map((tmpl, idx) => (
                    <button 
                      key={idx}
                      onClick={() => addManualTrap(tmpl)}
                      className="w-full text-left p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all group"
                    >
                       <p className="text-[11px] font-mono text-slate-300 group-hover:text-emerald-400 truncate">{tmpl.name}</p>
                       <div className="flex justify-between items-center mt-1">
                          <span className="text-[8px] text-slate-600 uppercase tracking-tighter">{tmpl.category}</span>
                          <Plus size={10} className="text-slate-700 group-hover:text-emerald-500" />
                       </div>
                    </button>
                 ))}
              </div>
           </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 min-h-[500px] relative flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                <Target size={16} />
                Deception Architecture
                </h3>
                {isAnyDeployed && (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-bold text-emerald-400 animate-pulse uppercase">
                        <Radio size={10} />
                        Live on Network
                    </span>
                )}
            </div>

            <div className="flex-1">
                {loading ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 py-20">
                    <Loader2 className="animate-spin mb-4 text-emerald-500" size={32} />
                    <p className="font-mono text-[10px] uppercase tracking-widest">Generating Deceptive Geometry...</p>
                </div>
                ) : baitFiles.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-700 border-2 border-dashed border-slate-800/50 rounded-lg py-20">
                    <Plus size={48} className="mb-4 opacity-5" />
                    <p className="text-xs font-mono uppercase tracking-widest opacity-40 italic">File system empty. Use Synthesis.</p>
                </div>
                ) : (
                <div className="space-y-4">
                    {baitFiles.map((file) => (
                    <div key={file.id} className={`space-y-2 bg-slate-950/30 p-3 rounded-lg border transition-all ${file.deployed ? 'border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.05)]' : 'border-slate-800/50'}`}>
                        <div className="flex items-center justify-between text-emerald-100/80">
                            <div className="flex items-center gap-3">
                                <Folder size={18} className={`${file.deployed ? 'text-emerald-500 fill-emerald-500/20' : 'text-slate-600'} transition-colors`} />
                                <span className="font-mono text-sm font-bold tracking-tight">{file.name}</span>
                            </div>
                            {file.deployed && <Check size={14} className="text-emerald-500" />}
                        </div>
                        <div className="space-y-1 ml-4 border-l border-slate-800/50 pl-4 py-1">
                        {file.children?.map((child: any, idx: number) => (
                            <div 
                            key={idx} 
                            onClick={() => handleFileClick(child)}
                            className={`flex items-center justify-between group text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors p-2 rounded hover:bg-emerald-500/5 ${child.deployed ? 'text-emerald-200/60' : ''}`}
                            >
                            <div className="flex items-center gap-3">
                                <File size={16} className={`${child.deployed ? 'text-emerald-500/50' : 'text-slate-700'} group-hover:text-emerald-500 transition-colors`} />
                                <span className="font-mono text-[11px]">{child.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                {child.deployed && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_rgba(16,185,129,1)]"></div>}
                                <Eye size={12} className="opacity-0 group-hover:opacity-100 text-emerald-500 transition-opacity" />
                            </div>
                            </div>
                        ))}
                        </div>
                    </div>
                    ))}
                </div>
                )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-6 border-b border-slate-800 pb-2">Sync Status</h3>
              <div className="space-y-4 font-mono">
                <div className="p-3 bg-slate-950 rounded border border-slate-800/50">
                  <span className="text-[9px] text-slate-600 block mb-1 uppercase tracking-tighter">Persona Sync</span>
                  <span className="text-white text-xs flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                     {persona}
                  </span>
                </div>
                <div className="p-3 bg-slate-950 rounded border border-slate-800/50">
                  <span className="text-[9px] text-slate-600 block mb-1 uppercase tracking-tighter">Asset Count</span>
                  <span className="text-white text-xs">
                    {baitFiles.reduce((acc, f) => acc + (f.children?.length || 0), 0)} Linked Traps
                  </span>
                </div>
                
                {deploying && (
                    <div className="space-y-2 mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex justify-between text-[9px] text-emerald-500 uppercase font-bold">
                            <span>Synchronizing...</span>
                            <span>{deploymentProgress}%</span>
                        </div>
                        <div className="h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                            <div 
                                className="h-full bg-emerald-500 transition-all duration-300" 
                                style={{ width: `${deploymentProgress}%` }}
                            ></div>
                        </div>
                    </div>
                )}
              </div>
            </div>

            <button 
              onClick={handleDeploy}
              disabled={baitFiles.length === 0 || deploying}
              className={`w-full flex items-center justify-center gap-2 py-3 mt-8 rounded-xl font-bold transition-all text-xs uppercase tracking-widest ${
                isAnyDeployed 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/20' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.1)]'
              } disabled:opacity-50`}
            >
              {deploying ? <Loader2 className="animate-spin" size={16} /> : (isAnyDeployed ? 'Sync Updates' : 'Deploy Assets')}
            </button>
          </div>
        </div>
      </div>

      {/* File Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
           <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in duration-200">
              <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <File size={16} className="text-emerald-500" />
                    <span className="text-xs font-mono font-bold text-white uppercase">{previewFile.name}</span>
                 </div>
                 <button onClick={() => setPreviewFile(null)} className="text-slate-500 hover:text-white transition-colors">
                    <X size={20} />
                 </button>
              </div>
              <div className="p-6 font-mono text-xs text-emerald-400/80 bg-slate-950 min-h-[300px] overflow-y-auto leading-relaxed relative">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.03)_0%,_transparent_70%)] pointer-events-none"></div>
                 <div className="flex justify-between items-center border-b border-emerald-500/10 pb-2 mb-4 relative z-10">
                   <span className="text-[10px] text-slate-600 uppercase tracking-widest">LOKI_HONEYPOT_STREAM_v2</span>
                   <span className="text-[10px] text-emerald-500/40 font-bold">MODE: SPOOFED_VIRTUALIZATION</span>
                 </div>
                 <pre className="whitespace-pre-wrap relative z-10 font-mono">
                   {previewFile.content}
                 </pre>
                 <div className="mt-12 border-t border-emerald-500/10 pt-4 text-[10px] text-slate-600 italic relative z-10">
                   // Integrity hash: {Math.random().toString(16).substring(2, 10)} - {Math.random().toString(16).substring(2, 10)}
                   <br />
                   // DECEPTION_ENGINE_SPOOF_READY. NO_DATA_LEAK_DETECTED.
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
