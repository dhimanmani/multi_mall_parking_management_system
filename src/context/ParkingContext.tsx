import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Mall, Vehicle, User, Slot, ParkingLog, AllocationStrategy, VehicleType } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ParkingContextType {
  malls: Mall[];
  activeMall: Mall | null;
  setActiveMall: (mall: Mall) => void;
  user: User | null;
  login: (username: string, role: string) => Promise<boolean>;
  logout: () => void;
  logs: ParkingLog[];
  strategy: AllocationStrategy;
  setStrategy: (s: AllocationStrategy) => void;
  parkVehicle: (plate: string, type: VehicleType) => { success: boolean; slot?: string; error?: string };
  exitVehicle: (plate: string) => { success: boolean; fee?: number; error?: string };
  simulationMode: boolean;
  setSimulationMode: (val: boolean) => void;
}

const ParkingContext = createContext<ParkingContextType | undefined>(undefined);

// Initial Mock Data
const INITIAL_MALLS: Mall[] = [
  {
    id: 'mall-1',
    name: 'Mall of Dehradun',
    location: 'Dehradun',
    floors: [
      {
        id: 'f1',
        mallId: 'mall-1',
        level: 0,
        name: 'Ground Floor',
        slots: Array.from({ length: 20 }, (_, i) => ({
          id: `s1-${i}`,
          floorId: 'f1',
          number: `G-${i + 1}`,
          status: i < 5 ? 'Occupied' : 'Available',
          type: i < 15 ? 'Car' : 'Bike',
          isVip: i < 3,
          currentVehicleId: i < 5 ? `v-${i}` : undefined
        }))
      },
      {
        id: 'f2',
        mallId: 'mall-1',
        level: 1,
        name: 'First Floor',
        slots: Array.from({ length: 20 }, (_, i) => ({
          id: `s2-${i}`,
          floorId: 'f2',
          number: `F1-${i + 1}`,
          status: 'Available',
          type: 'Car',
          isVip: false
        }))
      }
    ]
  }
];

export const ParkingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [malls, setMalls] = useState<Mall[]>(INITIAL_MALLS);
  const [activeMall, setActiveMall] = useState<Mall | null>(INITIAL_MALLS[0]);
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<ParkingLog[]>([]);
  const [strategy, setStrategy] = useState<AllocationStrategy>('Nearest');
  const [simulationMode, setSimulationMode] = useState(false);

  const login = async (username: string, role: string) => {
    // Simulate API call
    setUser({ id: 'u1', username, role: role as any, mallId: 'mall-1' });
    return true;
  };

  const logout = () => setUser(null);

  const parkVehicle = useCallback((plate: string, type: VehicleType) => {
    if (!activeMall) return { success: false, error: 'No active mall' };

    // Find available slot based on strategy
    let targetSlot: Slot | null = null;
    
    for (const floor of activeMall.floors) {
      const available = floor.slots.find(s => s.status === 'Available' && s.type === type);
      if (available) {
        targetSlot = available;
        break;
      }
    }

    if (!targetSlot) return { success: false, error: 'No slots available for this vehicle type' };

    // Update state
    const updatedMalls = malls.map(m => {
      if (m.id !== activeMall.id) return m;
      return {
        ...m,
        floors: m.floors.map(f => ({
          ...f,
          slots: f.slots.map(s => s.id === targetSlot?.id ? { ...s, status: 'Occupied' as const, currentVehicleId: plate } : s)
        }))
      };
    });

    setMalls(updatedMalls);
    setActiveMall(updatedMalls.find(m => m.id === activeMall.id) || null);

    const newLog: ParkingLog = {
      id: Math.random().toString(36).substr(2, 9),
      vehicleNumber: plate,
      vehicleType: type,
      slotNumber: targetSlot.number,
      floorName: activeMall.floors.find(f => f.id === targetSlot?.floorId)?.name || '',
      entryTime: new Date().toISOString(),
      status: 'Active'
    };

    setLogs(prev => [newLog, ...prev]);
    return { success: true, slot: targetSlot.number };
  }, [activeMall, malls]);

  const exitVehicle = useCallback((plate: string) => {
    const logIndex = logs.findIndex(l => l.vehicleNumber === plate && l.status === 'Active');
    if (logIndex === -1) return { success: false, error: 'Vehicle not found' };

    const log = logs[logIndex];
    const entryDate = new Date(log.entryTime);
    const exitDate = new Date();
    const durationHours = Math.max(1, Math.ceil((exitDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60)));
    const fee = durationHours * 10; //₹100 per hour

    // Update state
    const updatedMalls = malls.map(m => {
      if (m.id !== activeMall?.id) return m;
      return {
        ...m,
        floors: m.floors.map(f => ({
          ...f,
          slots: f.slots.map(s => s.currentVehicleId === plate ? { ...s, status: 'Available' as const, currentVehicleId: undefined } : s)
        }))
      };
    });

    setMalls(updatedMalls);
    setActiveMall(updatedMalls.find(m => m.id === activeMall?.id) || null);

    const updatedLogs = [...logs];
    updatedLogs[logIndex] = {
      ...log,
      exitTime: exitDate.toISOString(),
      fee,
      status: 'Completed'
    };
    setLogs(updatedLogs);

    return { success: true, fee };
  }, [activeMall, logs, malls]);

  // Simulation Mode
  useEffect(() => {
    if (!simulationMode) return;
    const interval = setInterval(() => {
      const action = Math.random() > 0.5 ? 'entry' : 'exit';
      if (action === 'entry') {
        const plate = `SIM-${Math.floor(Math.random() * 9000) + 1000}`;
        parkVehicle(plate, 'Car');
      } else {
        const activeLogs = logs.filter(l => l.status === 'Active');
        if (activeLogs.length > 0) {
          const randomLog = activeLogs[Math.floor(Math.random() * activeLogs.length)];
          exitVehicle(randomLog.vehicleNumber);
        }
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [simulationMode, parkVehicle, exitVehicle, logs]);

  return (
    <ParkingContext.Provider value={{
      malls, activeMall, setActiveMall, user, login, logout, logs, strategy, setStrategy, parkVehicle, exitVehicle, simulationMode, setSimulationMode
    }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => {
  const context = useContext(ParkingContext);
  if (!context) throw new Error('useParking must be used within a ParkingProvider');
  return context;
};
