import { Timestamp } from 'firebase/firestore';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type CarType = 'new' | 'used';
export type FuelType = 'essence' | 'diesel' | 'hybride' | 'electrique' | 'gpl';
export type Transmission = 'manuelle' | 'automatique';
export type Category = 'berline' | 'suv' | 'sportive' | 'utilitaire' | 'cabriolet' | 'coupe';

export interface CarSpecifications {
  engine: string;
  power: number; // ch
  torque: number; // Nm
  acceleration: number; // 0-100 km/h en secondes
  topSpeed: number; // km/h
  consumption: {
    city: number; // L/100km
    highway: number;
    mixed: number;
  };
  co2Emissions: number; // g/km
  fuelTankCapacity: number; // litres
  batteryCapacity?: number; // kWh (pour électriques)
  autonomy?: number; // km (pour électriques)
}

export interface CarDimensions {
  length: number; // mm
  width: number;
  height: number;
  wheelbase: number;
  trunkCapacity: number; // litres
  weight: number; // kg
  seats: number;
  doors: number;
}

export interface CarEquipment {
  exterior: string[];
  interior: string[];
  safety: string[];
  technology: string[];
  comfort: string[];
}

export interface Car {
  id: string;
  type: CarType;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number; // km
  fuelType: FuelType;
  transmission: Transmission;
  category: Category;
  color: string;
  images: string[];
  description: string;
  specifications: CarSpecifications;
  dimensions: CarDimensions;
  equipment: CarEquipment;
  featured: boolean;
  available: boolean;
  vin?: string; // Vehicle Identification Number
  registrationDate?: Date;
  previousOwners?: number;
  warranty?: {
    duration: number; // mois
    mileage: number; // km
    type: string;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Filters {
  type?: 'all' | CarType;
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  fuelType?: FuelType[];
  transmission?: Transmission;
  category?: Category;
  minMileage?: number;
  maxMileage?: number;
  searchTerm?: string;
}

export interface ContactRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  carId?: string;
  carName?: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Timestamp;
}

export interface Appointment {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  carId: string;
  carName: string;
  type: 'test_drive' | 'consultation';
  date: Date;
  time: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Timestamp;
}

export interface Favorite {
  userId: string;
  carId: string;
  createdAt: Timestamp;
}

export interface Statistics {
  totalCars: number;
  newCars: number;
  usedCars: number;
  totalRequests: number;
  pendingRequests: number;
  totalAppointments: number;
  monthlyRevenue: number;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}