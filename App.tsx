
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Splash } from './components/Splash';
import { BaitPanel } from './components/BaitPanel';
import { TrapTracker } from './components/TrapTracker';
import { Illusionist } from './components/Illusionist';
import { PersonaManager } from './components/PersonaManager';
import { NotificationSystem } from './components/NotificationSystem';
import { NAV_ITEMS } from './constants';
import { PersonaType, AlertNotification, SandboxTelemetry } from './types';
import { Shield, Settings, Lock, AlertCircle, Cpu, Volume2, VolumeX, Terminal, Search, Zap } from 'lucide-react';
import { soundService } from './services/soundService';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('tracker');
  const [persona, setPersona] = useState<PersonaType>('SYSADMIN');
  const [systemArmed, setSystemArmed] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const [sandboxLogs, setSandboxLogs] = useState<SandboxTelemetry[]>([]);
  const [deceptionScore, setDeceptionScore] = useState(74);
  
  const triggerAlertRef = useRef<((alert: Omit<AlertNotification, 'id' | 'timestamp'>) => void) | null>(null);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  const triggerAlert = (title: string, message: string, type: 'TRAP_TRIGGERED' | 'SYSTEM_ILLUSION' | 'INTRUSION_DETECTED') => {
    if (triggerAlertRef.current) {
      triggerAlertRef.current({ title, message, type });
    }
    if (type === 'TRAP_TRIGGERED') {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 300);
      setDeceptionScore(prev => Math.min(prev + 2, 100));
    }
  };

  useEffect(() => {
    // Only start background simulation after splash and if armed
    if (showSplash || !systemArmed) return;

    const interval = setInterval(() => {
      const calls = [
        { syscall: 'openat()', real: '/etc/shadow', spoof: '/dev/null_mask' },
        { syscall: 'read()', real: 'id_rsa_backup', spoof: 'random_bytes_stream' },
        { syscall: 'connect()', real: '192.168.1.15', spoof: 'localhost:5555' },
        { syscall: 'execve()', real: '/bin/sh', spoof: '/usr/bin/jail-shell' },
        { syscall: 'getuid()', real: '1000', spoof: '0' }
      ];
      const selected = calls[Math.floor(Math.random() * calls.length)];
      const newLog: SandboxTelemetry = {
        id: Math.random().toString(36),
        syscall: selected.syscall,
        realTarget: selected.real,
        spoofedResponse: selected.spoof,
        timestamp: new Date().toLocaleTimeString()
      };
      setSandboxLogs(prev => [newLog, ...prev].slice(0, 20));
      if (!isMuted && Math.random() > 0.8) soundService.playTyping();
    }, 1500);
    
    return () => clearInterval(interval);
  }, [showSplash, systemArmed, isMuted]);

  if (showSplash) {
    return <Splash onFinish={handleSplashFinish} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'bait': return <BaitPanel persona={persona} onTriggerAlert={triggerAlert} />;
      case 'tracker': return <TrapTracker />;
      case 'illusion': return <Illusionist onTriggerAlert={triggerAlert} />;
      case 'persona': return <PersonaManager currentPersona={persona} onPersonaChange={(p) => {
        if (!isMuted) soundService.playClick();
        setPersona(p);
      }} />;
      case 'loop': return (
        <div className="h-full flex flex-col p-6 space-y-6">
           <div className="flex justify-between items-center">
              <div>
                 <h2 className="text-2xl font-bold text-white">Loki's Loop</h2>
                 <p className="text-slate-400">Live containment telemetry of sandboxed malicious processes.</p>
              </div>
              <div className="flex items-center gap-3">
                 <div className="flex flex-col items-end">
                    <span className="text-[10px] text-slate-500 uppercase font-mono">Process Jail Status</span>
                    <span className="text-red-500 font-bold font-mono text-sm animate-pulse">CONTAINMENT_ACTIVE</span>
                 </div>
                 <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500">
                    <Lock size={20} />
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
              <div className="lg:col-span-1 space-y-6">
                 <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">Loop Mechanics</h4>
                    <div className="space-y-4">
                       {[
                         { icon: <Cpu size={14} />, label: 'Privileges', value: 'RESTRICTED' },
                         { icon: <Search size={14} />, label: 'I/O Tunnel', value: 'MOCKED' },
                         { icon: <Shield size={14} />, label: 'Network', value: 'SANDBOXED' }
                       ].map((m, i) => (
                         <div key={i} className="flex items-center justify-between p-3 bg-slate-950 rounded-lg border border-slate-800">
                            <div className="flex items-center gap-2 text-slate-400">
                               {m.icon}
                               <span className="text-[10px] font-mono">{m.label}</span>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-500">{m.value}</span>
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">Deception Health</h4>
                    <div className="flex flex-col items-center py-4">
                       <div className="relative w-24 h-24 mb-4">
                          <svg className="w-full h-full transform -rotate-90">
                             <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                             <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={251} strokeDashoffset={251 - (251 * deceptionScore) / 100} className="text-emerald-500" />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-white">
                             {deceptionScore}%
                          </div>
                       </div>
                       <p className="text-[10px] text-slate-500 uppercase tracking-tighter text-center">Convincibility Index</p>
                    </div>
                 </div>
              </div>

              <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col min-h-[500px] overflow-hidden">
                 <div className="p-4 bg-slate-900/50 border-b border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                       <Terminal size={16} className="text-emerald-500" />
                       <span className="text-xs font-mono font-bold text-white uppercase">Containment Stream</span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] font-mono">
                       <span className="text-slate-600">KERNEL_HOOK: VERIFIED</span>
                       <span className="text-red-500">TRAPPING ACTIVE</span>
                    </div>
                 </div>
                 <div className="p-4 flex-1 overflow-y-auto font-mono text-xs space-y-1">
                    {sandboxLogs.map((log) => (
                      <div key={log.id} className="grid grid-cols-12 gap-2 py-1 group hover:bg-slate-900/50 transition-colors">
                        <div className="col-span-1 text-slate-700">{log.timestamp}</div>
                        <div className="col-span-2 text-emerald-500 font-bold">{log.syscall}</div>
                        <div className="col-span-4 text-slate-400 truncate">{log.realTarget}</div>
                        <div className="col-span-1 text-center text-slate-700">→</div>
                        <div className="col-span-4 text-emerald-400 font-bold italic truncate">REPLACED_WITH("{log.spoofedResponse}")</div>
                      </div>
                    ))}
                    {sandboxLogs.length === 0 && (
                      <div className="h-full flex items-center justify-center text-slate-700 italic">
                        Waiting for intruder to take the bait...
                      </div>
                    )}
                 </div>
                 <div className="p-3 bg-slate-900/20 border-t border-slate-800 flex justify-between items-center text-[9px] font-mono text-slate-600">
                    <span>LOKI_SYSCALL_REDIRECTOR_v2.0</span>
                    <span className="text-emerald-500/50 uppercase">Zero Leak Policy Active</span>
                 </div>
              </div>
           </div>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className={`flex h-screen bg-slate-950 text-slate-200 overflow-hidden relative ${isGlitching ? 'glitch-active' : ''}`}>
      <div className="scanlines crt-flicker"></div>
      
      <NotificationSystem onRegisterTrigger={(fn) => triggerAlertRef.current = fn} />

      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Shield className="text-slate-950" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tighter">LOKI</h1>
            <p className="text-[10px] text-emerald-500 font-mono tracking-widest uppercase">Trickster Agent</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (!isMuted) soundService.playClick();
                setActiveTab(item.id);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
              {item.id === 'tracker' && (
                <span className="ml-auto w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_red]"></span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-4">
           <div className="flex items-center justify-between px-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Acoustic Logic</span>
              <button 
                onClick={() => {
                  if (isMuted) soundService.playClick();
                  setIsMuted(!isMuted);
                }}
                className={`p-1.5 rounded-lg border transition-all ${isMuted ? 'border-slate-800 text-slate-600' : 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5'}`}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
           </div>

           <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                 <span className="text-xs font-mono text-slate-500">SYS ARM</span>
                 <button 
                  onClick={() => {
                    if (!isMuted) soundService.playClick();
                    setSystemArmed(!systemArmed);
                  }}
                  className={`w-8 h-4 rounded-full relative transition-colors ${systemArmed ? 'bg-emerald-500' : 'bg-slate-800'}`}
                 >
                    <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${systemArmed ? 'left-4.5' : 'left-0.5'}`}></div>
                 </button>
              </div>
              <div className="flex items-center gap-2">
                 <div className={`w-1.5 h-1.5 rounded-full ${systemArmed ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
                 <span className="text-[10px] font-bold text-slate-300 tracking-wider">
                   {systemArmed ? 'LOKI_CORE::ARMED' : 'LOKI_CORE::STANDBY'}
                 </span>
              </div>
           </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 bg-[#020617] relative z-10">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/20 backdrop-blur-sm z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h2>
            <div className="h-4 w-px bg-slate-800"></div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 text-[10px] font-mono">
                  <span className="text-slate-500">MAPPING:</span>
                  <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{persona}</span>
               </div>
               <div className="flex items-center gap-2 text-[10px] font-mono">
                  <span className="text-slate-500">EFFICIENCY:</span>
                  <span className={`px-2 py-0.5 rounded border ${deceptionScore > 80 ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-orange-400 bg-orange-500/10 border-orange-500/20'}`}>
                    {deceptionScore}%
                  </span>
               </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-6 border-l border-slate-800">
               <div className="text-right">
                  <p className="text-sm font-bold text-white">Aura Admin</p>
                  <p className="text-[10px] text-emerald-500 font-mono tracking-widest uppercase">Authorized_Ops</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <Settings size={20} className="text-slate-400" />
               </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto">
          {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default App;
