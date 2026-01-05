
import React, { useState, useEffect, useCallback } from 'react';
import { AlertCircle, ShieldAlert, X, Bell, ExternalLink, Mail, Monitor } from 'lucide-react';
import { AlertNotification, NotificationSettings } from '../types';
import { soundService } from '../services/soundService';

interface Props {
  onRegisterTrigger: (fn: (alert: Omit<AlertNotification, 'id' | 'timestamp'>) => void) => void;
}

export const NotificationSystem: React.FC<Props> = ({ onRegisterTrigger }) => {
  const [notifications, setNotifications] = useState<AlertNotification[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>({
    desktop: true,
    email: false,
    webhook: false,
  });
  const [showSettings, setShowSettings] = useState(false);

  const addNotification = useCallback((alert: Omit<AlertNotification, 'id' | 'timestamp'>) => {
    const newAlert: AlertNotification = {
      ...alert,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleTimeString(),
    };

    setNotifications(prev => [newAlert, ...prev].slice(0, 5));
    soundService.playAlert();

    // Auto-dismiss after 8 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newAlert.id));
    }, 8000);

    // Mock external deliveries
    if (settings.email) console.log("%c[LOKI EMAIL ALERT] Sending to admin@aura.net...", "color: #10b981", newAlert);
    if (settings.webhook) console.log("%c[LOKI WEBHOOK ALERT] POSTing to configured endpoint...", "color: #3b82f6", newAlert);
  }, [settings]);

  useEffect(() => {
    onRegisterTrigger(addNotification);
  }, [onRegisterTrigger, addNotification]);

  return (
    <>
      {/* Floating Notifications */}
      <div className="fixed top-20 right-6 z-[60] flex flex-col gap-4 w-80 pointer-events-none">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className="pointer-events-auto bg-slate-900 border-l-4 border-emerald-500 border border-slate-800 rounded-r-lg shadow-2xl p-4 transform transition-all animate-in slide-in-from-right fade-in"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <ShieldAlert size={16} className="text-emerald-500" />
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">{n.type}</span>
              </div>
              <button onClick={() => setNotifications(prev => prev.filter(item => item.id !== n.id))} className="text-slate-500 hover:text-white transition-colors">
                <X size={14} />
              </button>
            </div>
            <h4 className="text-sm font-bold text-white mb-1">{n.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">{n.message}</p>
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-600">
              <span>{n.timestamp}</span>
              <span className="text-emerald-500/50">SECURE_TUNNEL_ACTIVE</span>
            </div>
          </div>
        ))}
      </div>

      {/* Settings Modal Toggle */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="bg-slate-900 border border-slate-800 p-3 rounded-full text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all shadow-xl"
        >
          <Bell size={24} />
        </button>
      </div>

      {showSettings && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-500">
                  <Bell size={20} />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Alert Configuration</h3>
              </div>
              <button onClick={() => setShowSettings(false)} className="text-slate-500 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-sm text-slate-400">Configure how Loki delivers real-time threat telemetry when honeypots are triggered.</p>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg group-hover:scale-110 transition-transform">
                      <Monitor size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Desktop Notifications</p>
                      <p className="text-[10px] text-slate-500">Overlay popups in browser environment</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.desktop} 
                    onChange={e => setSettings({...settings, desktop: e.target.checked})}
                    className="w-5 h-5 accent-emerald-500 rounded border-slate-700 bg-slate-800"
                  />
                </label>

                <label className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer group opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-orange-500/10 text-orange-400 rounded-lg group-hover:scale-110 transition-transform">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Email Integration</p>
                      <p className="text-[10px] text-slate-500">Immediate SMTP delivery to SOC</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.email} 
                    onChange={e => setSettings({...settings, email: e.target.checked})}
                    className="w-5 h-5 accent-emerald-500 rounded border-slate-700 bg-slate-800"
                  />
                </label>

                <label className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer group opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg group-hover:scale-110 transition-transform">
                      <ExternalLink size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Webhook Endpoint</p>
                      <p className="text-[10px] text-slate-500">Send JSON payload to remote server</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.webhook} 
                    onChange={e => setSettings({...settings, webhook: e.target.checked})}
                    className="w-5 h-5 accent-emerald-500 rounded border-slate-700 bg-slate-800"
                  />
                </label>
              </div>
            </div>
            <div className="p-4 bg-slate-950/50 border-t border-slate-800 text-center">
              <button 
                onClick={() => setShowSettings(false)}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold transition-all text-sm"
              >
                Save Protocol Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
