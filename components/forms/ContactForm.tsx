'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { contactSchema } from '@/lib/validators';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';
import { z } from 'zod';

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  carId?: string;
  carName?: string;
}

export default function ContactForm({ carId, carName }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      carId,
      carName,
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await addDoc(collection(db, 'contactRequests'), {
        ...data,
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      toast.success('Votre demande a été envoyée avec succès !', {
        duration: 4000,
      });
      reset();
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {carName && (
        <div className="glass-dark rounded-lg p-4 border border-primary-400/20">
          <p className="text-sm text-gray-400">Demande d'information concernant :</p>
          <p className="text-white font-semibold mt-1">{carName}</p>
        </div>
      )}

      <Input
        label="Nom complet"
        placeholder="Jean Dupont"
        error={errors.name?.message}
        icon={<User className="h-4 w-4" />}
        {...register('name')}
      />

      <Input
        type="email"
        label="Email"
        placeholder="jean.dupont@email.com"
        error={errors.email?.message}
        icon={<Mail className="h-4 w-4" />}
        {...register('email')}
      />

      <Input
        type="tel"
        label="Téléphone"
        placeholder="+33 6 12 34 56 78"
        error={errors.phone?.message}
        icon={<Phone className="h-4 w-4" />}
        {...register('phone')}
      />

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Message
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <textarea
            rows={5}
            placeholder="Décrivez votre demande..."
            className="flex w-full rounded-md border border-dark-700 bg-dark-800 px-3 py-2 pl-10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-none"
            {...register('message')}
          />
        </div>
        {errors.message && (
          <p className="mt-1 text-sm text-error">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        fullWidth
        size="lg"
        isLoading={isSubmitting}
      >
        <Send className="h-5 w-5 mr-2" />
        Envoyer la demande
      </Button>

      <p className="text-xs text-gray-500 text-center">
        Nous vous répondrons dans les plus brefs délais, généralement sous 24h.
      </p>
    </motion.form>
  );
}