import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { VehicleType } from '../types';
import { motion } from 'motion/react';
import { Car, Bike, Truck, Zap, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';

export const EntryExit: React.FC<{ mode: 'entry' | 'exit' }> = ({ mode }) => {
  const { parkVehicle, exitVehicle } = useParking();
  const [plate, setPlate] = useState('');
  const [type, setType] = useState<VehicleType>('Car');
  const [result, setResult] = useState<{ success: boolean; message: string; sub?: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plate) return;

    if (mode === 'entry') {
      const res = parkVehicle(plate, type);
      if (res.success) {
        setResult({ success: true, message: 'Vehicle Parked Successfully', sub: `Assigned Slot: ${res.slot}` });
        setPlate('');
      } else {
        setResult({ success: false, message: 'Parking Failed', sub: res.error });
      }
    } else {
      const res = exitVehicle(plate);
      if (res.success) {
        setResult({ success: true, message: 'Vehicle Exit Processed', sub: `Total Fee: ₹${res.fee}` });
        setPlate('');
      } else {
        setResult({ success: false, message: 'Exit Failed', sub: res.error });
      }
    }

    setTimeout(() => setResult(null), 5000);
  };

  const vehicleTypes: { type: VehicleType; icon: any }[] = [
    { type: 'Car', icon: Car },
    { type: 'Bike', icon: Bike },
    { type: 'Truck', icon: Truck },
    { type: 'EV', icon: Zap },
  ];

  return (
    <div className="max-w-2xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          {mode === 'entry' ? 'Vehicle Entry' : 'Vehicle Exit'}
        </h1>
        <p className="text-zinc-500 mt-2">
          {mode === 'entry' ? 'Register a new vehicle and assign a slot' : 'Process vehicle exit and calculate parking fees'}
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
        {/* Result Overlay */}
        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-6 backdrop-blur-md ${
              result.success ? 'bg-emerald-500/10' : 'bg-red-500/10'
            }`}
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
              result.success ? 'bg-emerald-500 text-black' : 'bg-red-500 text-white'
            }`}>
              {result.success ? <CheckCircle size={40} /> : <AlertCircle size={40} />}
            </div>
            <h3 className={`text-2xl font-bold ${result.success ? 'text-emerald-500' : 'text-red-500'}`}>
              {result.message}
            </h3>
            <p className="text-zinc-400 mt-2">{result.sub}</p>
            <button 
              onClick={() => setResult(null)}
              className="mt-8 px-8 py-2 bg-zinc-800 text-white rounded-xl text-sm font-bold hover:bg-zinc-700 transition-colors"
            >
              Close
            </button>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-3">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">Vehicle Number</label>
            <input 
              type="text"
              value={plate}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
              placeholder="ABC-1234"
              className="w-full bg-zinc-950 border-2 border-zinc-800 rounded-2xl py-5 px-6 text-2xl font-mono font-bold text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-zinc-800"
            />
          </div>

          {mode === 'entry' && (
            <div className="space-y-3">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">Vehicle Type</label>
              <div className="grid grid-cols-4 gap-4">
                {vehicleTypes.map((vt) => (
                  <button
                    key={vt.type}
                    type="button"
                    onClick={() => setType(vt.type)}
                    className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      type === vt.type 
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' 
                        : 'bg-zinc-950 border-zinc-800 text-zinc-600 hover:border-zinc-700'
                    }`}
                  >
                    <vt.icon size={24} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{vt.type}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button 
            type="submit"
            className={`w-full py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${
              mode === 'entry' 
                ? 'bg-emerald-500 hover:bg-emerald-400 text-black' 
                : 'bg-blue-500 hover:bg-blue-400 text-white'
            }`}
          >
            {mode === 'entry' ? 'Assign Slot' : 'Process Exit'}
            <ArrowRight size={20} />
          </button>
        </form>
      </div>

      {/* Quick Tips */}
      <div className="mt-12 grid grid-cols-2 gap-6">
        <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
          <h4 className="text-white font-bold text-sm mb-2">Smart Allocation</h4>
          <p className="text-zinc-500 text-xs leading-relaxed">The system automatically finds the closest available slot to the entrance for maximum efficiency.</p>
        </div>
        <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
          <h4 className="text-white font-bold text-sm mb-2">Real-time Sync</h4>
          <p className="text-zinc-500 text-xs leading-relaxed">Slot status is updated instantly across all operator terminals upon successful registration.</p>
        </div>
      </div>
    </div>
  );
};
