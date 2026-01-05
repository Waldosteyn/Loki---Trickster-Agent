
import React, { useState, useEffect } from 'react';
import { ShieldAlert, Terminal, MapPin, Eye, Zap, AlertTriangle, Search, Loader2, Info } from 'lucide-react';
import { TrapEvent } from '../types';
import { analyzeIntruderIntent } from '../services/geminiService';
import { soundService } from '../services/soundService';

const INITIAL_TRAPS: TrapEvent[] = [
  { id: '1', timestamp: '2025-05-15T14:20:11', intruderIp: '185.220.101.32', action: 'Accessed decoy: /admin/config.php', status: 'CONTAINED', severity: 'high' },
  { id: '2', timestamp: '2025-05-15T14:21:45', intruderIp: '45.14.71.12', action: 'Attempted login: sarah_finance', status: 'RE-ROUTING', severity: 'medium' },
  { id: '3', timestamp: '2025-05-15T14:22:10', intruderIp: '185.220.101.32', action: 'Listing files in /finance/tax_records', status: 'CONTAINED', severity: 'high' },
];

export const TrapTracker: React.FC = () => {
  const [traps, setTraps] = useState<TrapEvent[]>(INITIAL_TRAPS);
  const [activeIntruder, setActiveIntruder] = useState<TrapEvent | null>(INITIAL_TRAPS[0]);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async (trap: TrapEvent) => {
    soundService.playClick();
    setAnalyzing(true);
    setAnalysis(null);
    try {
      const result = await analyzeIntruderIntent(`IP: ${trap.intruderIp}, Action: ${trap.action}`);
      setAnalysis(result);
    } catch (e) {
      setAnalysis("Analysis failed. Loki core disconnected.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-6">Containment Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-3xl font-bold text-white">1,422</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Total Trap Triggers</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-emerald-500">100%</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Redirection Rate</p>
                </div>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 w-full"></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col min-h-[400px]">
             <h3 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-6">Attack Intel Analysis</h3>
             {analyzing ? (
               <div className="flex-1 flex flex-col items-center justify-center text-slate-500 font-mono text-xs">
                 <Loader2 className="animate-spin mb-4 text-emerald-500" size={32} />
                 <p>Profiling intruder behavior...</p>
               </div>
             ) : analysis ? (
               <div className="flex-1 overflow-y-auto space-y-4 font-mono text-[11px] text-emerald-400/80 leading-relaxed">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold mb-2">
                    <Search size={14} />
                    LOKI CORE REPORT
                  </div>
                  <div className="bg-slate-950 p-4 rounded-lg border border-emerald-500/20 whitespace-pre-wrap">
                    {analysis}
                  </div>
                  <button 
                    onClick={() => setAnalysis(null)}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded text-center transition-colors"
                  >
                    Clear Intel
                  </button>
               </div>
             ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-slate-700 text-center px-4">
                  <Info size={32} className="mb-4 opacity-10" />
                  <p className="text-xs italic mb-4">Select an intruder activity from the log and trigger AI analysis to profile their intent.</p>
                  <button 
                    disabled={!activeIntruder}
                    onClick={() => activeIntruder && handleAnalyze(activeIntruder)}
                    className="flex items-center gap-2 bg-emerald-600/10 border border-emerald-500/30 text-emerald-500 px-4 py-2 rounded-lg hover:bg-emerald-500/20 transition-all disabled:opacity-20"
                  >
                    <Search size={16} />
                    Run Deep Analysis
                  </button>
               </div>
             )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur">
              <div className="flex items-center gap-2">
                <Terminal size={18} className="text-emerald-500" />
                <h3 className="text-sm font-mono text-white uppercase font-bold">Intruder Activity Monitor</h3>
              </div>
              <div className="flex gap-2">
                 <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-red-500/10 text-red-400 font-bold border border-red-500/20">
                   <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                   LIVE FEED
                 </span>
              </div>
            </div>

            <div className="p-0 overflow-y-auto max-h-[600px] font-mono text-sm bg-slate-950">
              {traps.map((trap) => (
                <div 
                  key={trap.id} 
                  className={`p-4 border-b border-slate-900 hover:bg-slate-900/40 cursor-pointer transition-colors ${activeIntruder?.id === trap.id ? 'bg-slate-900/60 border-l-2 border-l-emerald-500' : ''}`}
                  onClick={() => {
                    soundService.playClick();
                    setActiveIntruder(trap);
                  }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-emerald-500 font-bold">[{trap.timestamp.split('T')[1]}]</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      trap.severity === 'high' ? 'bg-red-500/10 text-red-500' : 
                      trap.severity === 'medium' ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'
                    }`}>
                      SEV: {trap.severity.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-1 text-xs">
                    <span className="text-slate-500">IP:</span>
                    <span className="text-slate-300">{trap.intruderIp}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500">ACTION:</span>
                    <span className="text-white italic">{trap.action}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
