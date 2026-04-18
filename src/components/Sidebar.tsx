import React from 'react';
import { 
  LayoutDashboard, 
  Car, 
  Map as MapIcon, 
  FileText, 
  Settings, 
  LogOut,
  PlusCircle,
  MinusCircle,
  Activity
} from 'lucide-react';
import { useParking } from '../context/ParkingContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { logout, user, simulationMode, setSimulationMode } = useParking();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'slots', label: 'Slot Map', icon: MapIcon },
    { id: 'entry', label: 'Vehicle Entry', icon: PlusCircle },
    { id: 'exit', label: 'Vehicle Exit', icon: MinusCircle },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col p-6">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
          <Car size={20} className="text-black" />
        </div>
        <span className="text-white font-bold tracking-tighter text-xl">APMS</span>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === item.id 
                ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        {/* Simulation Toggle */}
        <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Simulation</span>
            <Activity size={12} className={simulationMode ? "text-emerald-500" : "text-zinc-700"} />
          </div>
          <button 
            onClick={() => setSimulationMode(!simulationMode)}
            className={cn(
              "w-full py-2 rounded-lg text-[10px] font-bold uppercase transition-all",
              simulationMode ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-400"
            )}
          >
            {simulationMode ? "Stop Live Mode" : "Start Live Mode"}
          </button>
        </div>

        <div className="flex items-center gap-3 px-2 py-4 border-t border-zinc-800">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-black font-bold">
            {user?.username[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{user?.username}</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">{user?.role}</p>
          </div>
          <button 
            onClick={logout}
            className="text-zinc-600 hover:text-red-400 transition-colors"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
