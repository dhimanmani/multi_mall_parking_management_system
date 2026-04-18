export type VehicleType = 'Car' | 'Bike' | 'Truck' | 'EV';
export type SlotStatus = 'Available' | 'Occupied' | 'Reserved' | 'Inactive';
export type UserRole = 'Super Admin' | 'Mall Admin' | 'Operator';
export type AllocationStrategy = 'Nearest' | 'VIP Priority' | 'Balanced';


export interface Vehicle {
  id: string;
  licensePlate: string;
  type: VehicleType;
  entryTime: Date;
  exitTime?: Date;
  slotId: string;
  fee?: number;
}

export interface Slot {
  id: string;
  floorId: string;
  number: string;
  status: SlotStatus;
  type: VehicleType;
  currentVehicleId?: string;
  isVip?: boolean;
}

export interface Floor {
  id: string;
  mallId: string;
  level: number;
  name: string;
  slots: Slot[];
}

export interface Mall {
  id: string;
  name: string;
  location: string;
  floors: Floor[];
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  mallId?: string; // Mall Admin/Operator are tied to a mall
}

export interface ParkingLog {
  id: string;
  vehicleNumber: string;
  vehicleType: VehicleType;
  slotNumber: string;
  floorName: string;
  entryTime: string;
  exitTime?: string;
  fee?: number;
  status: 'Active' | 'Completed';
}
