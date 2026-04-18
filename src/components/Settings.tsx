import React from 'react';
import { useParking } from '../context/ParkingContext';
import { Settings as SettingsIcon, Building2, Layers, Cpu, Bell, Shield } from 'lucide-react';

export const Settings: React.FC = () => {
  const { activeMall, strategy, setStrategy } = useParking();

  const strategies = [
    { id: 'Nearest', label: 'Nearest Slot', desc: 'Prioritizes slots closest to the entry point to minimize driving time.' },
    { id: 'VIP Priority', label: 'VIP Reserved', desc: 'Ensures VIP slots are held for authorized vehicles even if standard slots are available.' },
    { id: 'Balanced', label: 'Balanced Load', desc: 'Distributes vehicles evenly across all floors to prevent congestion in specific zones.' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">System Configuration</h1>
        <p className="text-zinc-500 mt-1">Manage mall settings and AI allocation strategies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mall Info */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3 text-emerald-500">
            <Building2 size={20} />
            <h3 className="text-lg font-bold text-white">Mall Identity</h3>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Mall Name</label>
              <input 
                type="text" 
                defaultValue={activeMall?.name}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Location</label>
              <input 
                type="text" 
                defaultValue={activeMall?.location}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* AI Strategy */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3 text-emerald-500">
            <Cpu size={20} />
            <h3 className="text-lg font-bold text-white">AI Allocation Strategy</h3>
          </div>
          
          <div className="space-y-3">
            {strategies.map((s) => (
              <button
                key={s.id}
                onClick={() => setStrategy(s.id as any)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                  strategy === s.id 
                    ? 'bg-emerald-500/10 border-emerald-500' 
                    : 'bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600'
                }`}
              >
                <p className={`text-sm font-bold ${strategy === s.id ? 'text-emerald-500' : 'text-white'}`}>{s.label}</p>
                <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{s.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Floors & Slots */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3 text-emerald-500">
            <Layers size={20} />
            <h3 className="text-lg font-bold text-white">Infrastructure</h3>
          </div>
          
          <div className="space-y-4">
            {activeMall?.floors.map((floor) => (
              <div key={floor.id} className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
                <div>
                  <p className="text-sm font-bold text-white">{floor.name}</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold">{floor.slots.length} Slots Total</p>
                </div>
                <button className="text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors uppercase tracking-widest">Manage</button>
              </div>
            ))}
            <button className="w-full py-3 border-2 border-dashed border-zinc-700 rounded-2xl text-zinc-500 text-xs font-bold uppercase tracking-widest hover:border-zinc-500 hover:text-zinc-300 transition-all">
              + Add New Floor
            </button>
          </div>
        </div>

        {/* Notifications & Security */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3 text-emerald-500">
            <Shield size={20} />
            <h3 className="text-lg font-bold text-white">System Security</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell size={18} className="text-zinc-500" />
                <span className="text-sm text-zinc-300">Push Notifications</span>
              </div>
              <div className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield size={18} className="text-zinc-500" />
                <span className="text-sm text-zinc-300">Two-Factor Auth</span>
              </div>
              <div className="w-10 h-5 bg-zinc-700 rounded-full relative">
                <div className="absolute left-1 top-1 w-3 h-3 bg-zinc-500 rounded-full" />
              </div>
            </div>
            <button className="w-full mt-4 py-3 bg-zinc-800 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-zinc-700 transition-all">
              Update Security Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
