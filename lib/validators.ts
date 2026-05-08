import { z } from 'zod';

// Contact Form Schema
export const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(10, 'Numéro de téléphone invalide'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
  carId: z.string().optional(),
  carName: z.string().optional(),
});

// Appointment Form Schema
export const appointmentSchema = z.object({
  carId: z.string(),
  carName: z.string(),
  type: z.enum(['test_drive', 'consultation']),
  date: z.string().min(1, 'Veuillez sélectionner une date'),
  time: z.string().min(1, 'Veuillez sélectionner une heure'),
  userName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  userEmail: z.string().email('Email invalide'),
  userPhone: z.string().min(10, 'Numéro de téléphone invalide'),
  message: z.string().optional(),
});

// Login Schema
export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
});

// Register Schema
export const registerSchema = z.object({
  displayName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

// Car Schema
export const carSchema = z.object({
  type: z.enum(['new', 'used']),
  brand: z.string().min(1, 'La marque est requise'),
  model: z.string().min(1, 'Le modèle est requis'),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  price: z.number().min(0, 'Le prix doit être positif'),
  mileage: z.number().min(0, 'Le kilométrage doit être positif'),
  fuelType: z.enum(['essence', 'diesel', 'hybride', 'electrique', 'gpl']),
  transmission: z.enum(['manuelle', 'automatique']),
  category: z.enum(['berline', 'suv', 'sportive', 'utilitaire', 'cabriolet', 'coupe']),
  color: z.string().min(1, 'La couleur est requise'),
  description: z.string().min(50, 'La description doit contenir au moins 50 caractères'),
  specifications: z.object({
    engine: z.string(),
    power: z.number().min(0),
    torque: z.number().min(0),
    acceleration: z.number().min(0),
    topSpeed: z.number().min(0),
    consumption: z.object({
      city: z.number().min(0),
      highway: z.number().min(0),
      mixed: z.number().min(0),
    }),
    co2Emissions: z.number().min(0),
    fuelTankCapacity: z.number().min(0),
    batteryCapacity: z.number().optional(),
    autonomy: z.number().optional(),
  }),
  dimensions: z.object({
    length: z.number().min(0),
    width: z.number().min(0),
    height: z.number().min(0),
    wheelbase: z.number().min(0),
    trunkCapacity: z.number().min(0),
    weight: z.number().min(0),
    seats: z.number().min(1).max(9),
    doors: z.number().min(2).max(5),
  }),
  featured: z.boolean().default(false),
  available: z.boolean().default(true),
  vin: z.string().optional(),
  registrationDate: z.date().optional(),
  previousOwners: z.number().optional(),
  warranty: z.object({
    duration: z.number(),
    mileage: z.number(),
    type: z.string(),
  }).optional(),
});

// User Profile Schema
export const userProfileSchema = z.object({
  displayName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().optional(),
  photoURL: z.string().url().optional(),
});

// Newsletter Schema
export const newsletterSchema = z.object({
  email: z.string().email('Email invalide'),
});