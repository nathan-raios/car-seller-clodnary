'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Calendar, Clock, Send, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { appointmentSchema } from '@/lib/validators';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import toast from 'react-hot-toast';
import { z } from 'zod';

type AppointmentFormData = z.infer<typeof appointmentSchema>;

interface AppointmentFormProps {
  carId: string;
  carName: string;
}

const appointmentTypes = [
  { value: 'test_drive', label: 'Essai routier' },
  { value: 'consultation', label: 'Consultation' },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00',
];

export default function AppointmentForm({ carId, carName }: AppointmentFormProps) {
  const { user, userData } = useAuth();
  const [selectedDate, setSelectedDate] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      carId,
      carName,
      userName: userData?.displayName || '',
      userEmail: user?.email || '',
    },
  });

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      await addDoc(collection(db, 'appointments'), {
        ...data,
        userId: user?.uid || 'guest',
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      toast.success('Votre rendez-vous a été réservé !', {
        duration: 4000,
      });
      reset();
    } catch (error) {
      console.error('Error submitting appointment form:', error);
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  // Get min date (today)
  const today = new Date().toISOString().split('T')[0];

  // Get max date (3 months from now)
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div className="glass-dark rounded-lg p-4 border border-primary-400/20">
        <p className="text-sm text-gray-400">Rendez-vous pour :</p>
        <p className="text-white font-semibold mt-1">{carName}</p>
      </div>

      <Select
        label="Type de rendez-vous"
        options={appointmentTypes}
        error={errors.type?.message}
        {...register('type')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <input
              type="date"
              min={today}
              max={maxDateStr}
              className="flex h-10 w-full rounded-md border border-dark-700 bg-dark-800 px-3 py-2 pl-10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-200"
              {...register('date')}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          {errors.date && (
            <p className="mt-1 text-sm text-error">{errors.date.message}</p>
          )}
        </div>

        <Select
          label="Heure"
          options={[
            { value: '', label: 'Sélectionner une heure' },
            ...timeSlots.map((time) => ({ value: time, label: time })),
          ]}
          error={errors.time?.message}
          {...register('time')}
        />
      </div>

      <Input
        label="Nom complet"
        placeholder="Jean Dupont"
        error={errors.userName?.message}
        icon={<User className="h-4 w-4" />}
        {...register('userName')}
      />

      <Input
        type="email"
        label="Email"
        placeholder="jean.dupont@email.com"
        error={errors.userEmail?.message}
        icon={<Mail className="h-4 w-4" />}
        {...register('userEmail')}
      />

      <Input
        type="tel"
        label="Téléphone"
        placeholder="+33 6 12 34 56 78"
        error={errors.userPhone?.message}
        icon={<Phone className="h-4 w-4" />}
        {...register('userPhone')}
      />

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Message (optionnel)
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <textarea
            rows={4}
            placeholder="Questions ou demandes particulières..."
            className="flex w-full rounded-md border border-dark-700 bg-dark-800 px-3 py-2 pl-10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-200 resize-none"
            {...register('message')}
          />
        </div>
      </div>

      <Button
        type="submit"
        fullWidth
        size="lg"
        isLoading={isSubmitting}
      >
        <Send className="h-5 w-5 mr-2" />
        Confirmer le rendez-vous
      </Button>

      <p className="text-xs text-gray-500 text-center">
        Vous recevrez une confirmation par email une fois votre demande validée.
      </p>
    </motion.form>
  );
}