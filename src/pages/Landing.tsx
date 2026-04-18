import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, User, ShieldCheck, ChevronRight, Info } from 'lucide-react';
import { useParking } from '../context/ParkingContext';

const TopDownCar = ({ color = "#34d399", className = "" }: { color?: string, className?: string }) => (
  <svg viewBox="0 0 100 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Car Body */}
    <rect x="5" y="5" width="90" height="50" rx="12" fill={color} />
    {/* Windshield */}
    <rect x="25" y="10" width="15" height="40" rx="2" fill="rgba(0,0,0,0.3)" />
    {/* Rear Window */}
    <rect x="75" y="10" width="10" height="40" rx="2" fill="rgba(0,0,0,0.3)" />
    {/* Roof */}
    <rect x="45" y="12" width="25" height="36" rx="4" fill="rgba(0,0,0,0.1)" />
    {/* Headlights */}
    <circle cx="10" cy="15" r="3" fill="white" className="animate-pulse" />
    <circle cx="10" cy="45" r="3" fill="white" className="animate-pulse" />
    {/* Tail lights */}
    <rect x="92" y="12" width="4" height="8" rx="1" fill="#ef4444" />
    <rect x="92" y="40" width="4" height="8" rx="1" fill="#ef4444" />
  </svg>
);

export const LandingPage: React.FC = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);
  const { login } = useParking();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Operator');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      await login(username, role);
    } else {
      setError('Please enter credentials');
    }
  };

  // Static parked cars for realism
  const staticCars = [
    { x: 100, y: 50, color: "#475569", rotate: 90 },
    { x: 100, y: 150, color: "#94a3b8", rotate: 90 },
    { x: 100, y: 350, color: "#64748b", rotate: 90 },
    { x: 600, y: 50, color: "#334155", rotate: -90 },
    { x: 600, y: 150, color: "#1e293b", rotate: -90 },
    { x: 600, y: 250, color: "#4b5563", rotate: -90 },
    { x: 600, y: 450, color: "#374151", rotate: -90 },
  ];

  return (
    <div className="relative h-screen w-full bg-[#1a1a1a] overflow-hidden font-sans">
      {/* Asphalt Texture */}
      <div className="absolute inset-0 opacity-20" 
           style={{ 
             backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
             backgroundSize: '4px 4px' 
           }} />

      {/* Parking Lot Markings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[800px] h-[600px] bg-[#222] rounded-[40px] border-[12px] border-[#2a2a2a] shadow-2xl overflow-hidden">
          {/* Road Lines */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-zinc-700/50 border-x-8 border-dashed border-zinc-700/20 -translate-x-1/2" />
          
          {/* Parking Slots Left */}
          <div className="absolute left-0 top-0 bottom-0 w-48 flex flex-col justify-around border-r-4 border-zinc-600/30">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={`l-${i}`} className="h-24 border-b-2 border-zinc-600/20 flex items-center justify-center relative">
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/10" />
                <span className="absolute left-4 text-[10px] font-bold text-zinc-700 uppercase tracking-tighter">A-{i+1}</span>
              </div>
            ))}
          </div>

          {/* Parking Slots Right */}
          <div className="absolute right-0 top-0 bottom-0 w-48 flex flex-col justify-around border-l-4 border-zinc-600/30">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={`r-${i}`} className="h-24 border-b-2 border-zinc-600/20 flex items-center justify-center relative">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/10" />
                <span className="absolute right-4 text-[10px] font-bold text-zinc-700 uppercase tracking-tighter">B-{i+1}</span>
              </div>
            ))}
          </div>

          {/* Static Cars */}
          {staticCars.map((car, i) => (
            <div 
              key={i} 
              className="absolute w-20 h-12" 
              style={{ left: car.x, top: car.y, transform: `rotate(${car.rotate}deg)` }}
            >
              <TopDownCar color={car.color} className="opacity-80" />
            </div>
          ))}

          {/* The Main Animated Car */}
          <motion.div
            initial={{ x: 360, y: 700, rotate: -90 }}
            animate={{ 
              x: [360, 360, 380, 380, 100], 
              y: [700, 200, 140, 140, 240],
              rotate: [-90, -90, -70, -70, 90]
            }}
            transition={{ 
              duration: 7, 
              times: [0, 0.4, 0.6, 0.7, 1], 
              ease: [0.45, 0.05, 0.55, 0.95] 
            }}
            onAnimationComplete={() => {
              setTimeout(() => setShowLogin(true), 1000);
            }}
            className="absolute w-20 h-12 z-20"
          >
            {/* Car Shadow */}
            <div className="absolute inset-0 bg-black/40 blur-lg translate-y-2 translate-x-1 rounded-xl" />
            
            <TopDownCar color="#10b981" className="relative drop-shadow-[0_0_20px_rgba(16,185,129,0.4)]" />
            
            {/* Brake Lights Glow on Stop & Reverse */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 0, 1, 1, 0, 1, 0] 
              }}
              transition={{ 
                times: [0, 0.55, 0.6, 0.7, 0.75, 0.95, 1],
                duration: 7 
              }}
              className="absolute right-0 top-0 bottom-0 w-4 bg-red-500/60 blur-md rounded-full" 
            />

            {/* Reverse Lights (White) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 0, 1, 0] 
              }}
              transition={{ 
                times: [0, 0.7, 0.75, 1],
                duration: 7 
              }}
              className="absolute right-0 top-1 bottom-1 w-2 bg-white/80 blur-sm rounded-full" 
            />
          </motion.div>
        </div>
      </div>

      {/* Header Info */}
      <div className="absolute top-12 left-12 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <ShieldCheck className="text-black" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter leading-none">APMS <span className="text-emerald-500 font-light italic">CORE</span></h1>
            <p className="text-zinc-500 text-[10px] uppercase tracking-[0.3em] mt-1 font-bold">Autonomous Parking Management</p>
          </div>
        </motion.div>
      </div>

      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-50 p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden"
            >
              {/* Decorative Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[60px] rounded-full" />
              
              <div className="text-center mb-10 relative">
                <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-zinc-700">
                  <Lock className="text-emerald-500" size={32} />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight">System Access</h2>
                <p className="text-zinc-500 text-sm mt-2">Authenticated personnel only</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6 relative">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Username</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={20} />
                    <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-zinc-700"
                      placeholder="admin_id"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Access Key</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={20} />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-zinc-700"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Authorization Level</label>
                  <select 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
                  >
                    <option>Super Admin</option>
                    <option>Mall Admin</option>
                    <option>Operator</option>
                  </select>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-red-500 text-xs bg-red-500/10 p-3 rounded-xl border border-red-500/20"
                  >
                    <Info size={14} />
                    {error}
                  </motion.div>
                )}

                <button 
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-5 rounded-2xl mt-4 flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-[0_10px_20px_rgba(16,185,129,0.2)]"
                >
                  INITIALIZE SESSION <ChevronRight size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Status */}
      <div className="absolute bottom-8 left-12 flex items-center gap-8 text-[9px] text-zinc-600 uppercase tracking-[0.3em] font-bold">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
          Neural Link Active
        </div>
        <div>Secure Node: 172.16.0.1</div>
        <div className="text-zinc-800">© 2026 APMS GLOBAL</div>
      </div>
    </div>
  );
};

