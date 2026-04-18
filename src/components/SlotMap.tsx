import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { Slot } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Car, Bike, Truck, Zap } from 'lucide-react';

export const SlotMap: React.FC = () => {
  const { activeMall } = useParking();
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);

  if (!activeMall) return null;

  const currentFloor = activeMall.floors[activeFloorIndex];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/20';
      case 'Occupied': return 'bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20';
      case 'Reserved': return 'bg-amber-500/10 border-amber-500/30 text-amber-500 hover:bg-amber-500/20';
      default: return 'bg-zinc-800 border-zinc-700 text-zinc-500';
    }
  };

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'Car': return <Car size={20} />;
      case 'Bike': return <Bike size={20} />;
      case 'Truck': return <Truck size={20} />;
      case 'EV': return <Zap size={20} />;
      default: return <Car size={20} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Parking Layout</h1>
          <p className="text-zinc-500 mt-1">Visual floor map for {activeMall.name}</p>
        </div>
        
        <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
          {activeMall.floors.map((floor, idx) => (
            <button
              key={floor.id}
              onClick={() => setActiveFloorIndex(idx)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFloorIndex === idx ? 'bg-emerald-500 text-black shadow-lg' : 'text-zinc-500 hover:text-white'
              }`}
            >
              {floor.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Slot Grid */}
        <div className="lg:col-span-3 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {currentFloor.slots.map((slot) => (
              <motion.button
                key={slot.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedSlot(slot)}
                className={`h-32 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all relative overflow-hidden ${getStatusColor(slot.status)}`}
              >
                {slot.isVip && (
                  <div className="absolute top-2 right-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                  </div>
                )}
                <div className="opacity-60">{getVehicleIcon(slot.type)}</div>
                <span className="text-lg font-bold tracking-tighter">{slot.number}</span>
                <span className="text-[10px] uppercase font-bold opacity-50">{slot.status}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Details Panel */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 h-fit sticky top-8">
          <AnimatePresence mode="wait">
            {selectedSlot ? (
              <motion.div
                key={selectedSlot.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Slot Details</h3>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusColor(selectedSlot.status)}`}>
                    {selectedSlot.status}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Slot Number</p>
                    <p className="text-2xl font-bold text-white">{selectedSlot.number}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Type</p>
                      <p className="text-sm font-bold text-white">{selectedSlot.type}</p>
                    </div>
                    <div className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">VIP Slot</p>
                      <p className="text-sm font-bold text-white">{selectedSlot.isVip ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  {selectedSlot.status === 'Occupied' && (
                    <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/20">
                      <p className="text-[10px] text-red-500/70 uppercase tracking-widest mb-1">Current Vehicle</p>
                      <p className="text-xl font-bold text-red-500">{selectedSlot.currentVehicleId}</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-zinc-800">
                  <div className="flex items-start gap-3 text-zinc-500 text-xs">
                    <Info size={16} className="shrink-0 mt-0.5" />
                    <p>AI strategy currently prioritizing nearest available slots for standard vehicles.</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-600">
                  <MapIcon size={32} />
                </div>
                <div>
                  <p className="text-white font-bold">No Slot Selected</p>
                  <p className="text-zinc-500 text-sm">Click on a slot to view detailed information and occupancy status.</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const MapIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
    <line x1="8" y1="2" x2="8" y2="18"></line>
    <line x1="16" y1="6" x2="16" y2="22"></line>
  </svg>
);
