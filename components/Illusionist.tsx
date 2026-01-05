
import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, SkipForward, Info, Bug, Wind, Terminal, AlertTriangle } from 'lucide-react';
import { soundService } from '../services/soundService';

interface Props {
  onTriggerAlert: (title: string, message: string, type: 'TRAP_TRIGGERED' | 'SYSTEM_ILLUSION' | 'INTRUSION_DETECTED') => void;
}

export const Illusionist: React.FC<Props> = ({ onTriggerAlert }) => {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const simulations = [
    { id: 'lag', name: 'Artificial System Lag', icon: <Wind size={18} />, desc: 'Simulate high CPU usage to frustrate attackers.' },
    { id: 'popups', name: 'Fake Warning Dialogs', icon: <AlertTriangle size={18} className="text-yellow-500" />, desc: 'Deploy misleading security alerts to divert attention.' },
    { id: 'traffic', name: 'Mimic User Traffic', icon: <SkipForward size={18} />, desc: 'Generate phantom browsing and file activity.' },
    { id: 'errors', name: 'Corrupt Response API', icon: <Bug size={18} className="text-red-500" />, desc: 'Force internal server errors on restricted endpoints.' }
  ];

  const toggleSimulation = (id: string) => {
    soundService.playClick();
    if (activeSimulation === id) {
      setActiveSimulation(null);
      setIsPlaying(false);
      onTriggerAlert("Simulation Terminated", `Illusion protocol ${id.toUpperCase()} has been disabled.`, "SYSTEM_ILLUSION");
    } else {
      setActiveSimulation(id);
      setIsPlaying(true);
      setLogs([`[INIT] Starting illusion: ${id.toUpperCase()}`, ...logs.slice(0, 10)]);
      onTriggerAlert("Simulation Active", `Loki is now projecting the ${id.toUpperCase()} illusion to all connected sessions.`, "SYSTEM_ILLUSION");
      
      if (id === 'errors') soundService.playError();
      if (id === 'popups') soundService.playAlert();
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const messages = [
        "Broadcasting phantom process ID: " + Math.floor(Math.random() * 9000),
        "Injecting jitter into network packets (140ms - 420ms)",
        "Rendering fake directory listing for /etc/shadow_backup",
        "Simulating root user activity in terminal pts/0",
        "Sending misleading heartbeat signal to external listener"
      ];
      
      const msg = messages[Math.floor(Math.random() * messages.length)];
      setLogs(prev => [`[EXEC] ${msg}`, ...prev.slice(0, 15)]);
      
      // Random system sounds for realism
      const rand = Math.random();
      if (rand > 0.7) soundService.playTyping();
      if (rand > 0.95) soundService.playAlert();
      
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Illusion Playback</h2>
          <p className="text-slate-400">Control the virtual environment presented to intruders.</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => {
                soundService.playClick();
                setIsPlaying(!isPlaying);
             }}
             disabled={!activeSimulation}
             className={`p-2 rounded border transition-colors ${isPlaying ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500'} disabled:opacity-20`}
           >
             {isPlaying ? <Pause size={20} /> : <Play size={20} />}
           </button>
           <button 
             onClick={() => {
                soundService.playClick();
                setActiveSimulation(null); 
                setIsPlaying(false); 
                setLogs([]);
             }}
             className="p-2 rounded bg-slate-800 border border-slate-700 text-white"
           >
             <Square size={20} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {simulations.map((sim) => (
          <button
            key={sim.id}
            onClick={() => toggleSimulation(sim.id)}
            className={`p-4 rounded-xl border text-left transition-all ${
              activeSimulation === sim.id 
                ? 'bg-emerald-500/10 border-emerald-500 ring-1 ring-emerald-500' 
                : 'bg-slate-900 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="mb-3 p-2 bg-slate-950 rounded-lg w-fit">{sim.icon}</div>
            <h4 className="font-bold text-white text-sm mb-1">{sim.name}</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-wider">{sim.desc}</p>
          </button>
        ))}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden font-mono text-xs h-[400px] flex flex-col">
        <div className="p-3 bg-slate-900/50 border-b border-slate-800 flex items-center justify-between">
          <span className="text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-2">
            <Terminal size={14} />
            Illusion Core Output
          </span>
          <span className="text-slate-600">ENCRYPTION: AES-256-CHAOS</span>
        </div>
        <div className="p-4 overflow-y-auto flex-1 space-y-1">
          {logs.map((log, i) => (
            <div key={i} className={`${log.startsWith('[EXEC]') ? 'text-slate-400' : 'text-emerald-400 font-bold'}`}>
              <span className="opacity-30 mr-2">{new Date().toLocaleTimeString()}</span>
              {log}
            </div>
          ))}
          {logs.length === 0 && (
            <div className="h-full flex items-center justify-center text-slate-700 italic">
              Simulation engine idle...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
