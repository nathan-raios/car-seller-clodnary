'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { userProfileSchema } from '@/lib/validators';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { PageLoader } from '@/components/ui/Loader';
import toast from 'react-hot-toast';
import { z } from 'zod';

type ProfileFormData = z.infer<typeof userProfileSchema>;

export default function ProfilPage() {
  const { user, userData, loading } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(userProfileSchema),
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/profil');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (userData) {
      reset({
        displayName: userData.displayName,
        email: userData.email,
        phone: '',
      });
    }
  }, [userData, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    if (!user) return;

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        displayName: data.displayName,
        updatedAt: new Date(),
      });

      toast.success('Profil mis à jour avec succès !');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Erreur lors de la mise à jour');
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Mon profil
          </h1>
          <p className="text-gray-400">Gérez vos informations personnelles</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="glass-dark rounded-lg p-6 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-gold mb-4">
                {userData?.photoURL ? (
                  <img
                    src={userData.photoURL}
                    alt={userData.displayName}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="h-12 w-12 text-white" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-white mb-1">
                {userData?.displayName}
              </h3>
              <p className="text-sm text-gray-400 mb-4">{userData?.email}</p>
              <div className="inline-flex items-center gap-2 bg-primary-400/20 text-primary-400 px-3 py-1 rounded-full text-sm">
                {userData?.role === 'admin' ? '👑 Admin' : '👤 Membre'}
              </div>
            </div>
          </motion.div>

          {/* Profile Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-dark rounded-lg p-6">
              <h3 className="text-xl font-display font-bold text-white mb-6">
                Informations personnelles
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                  label="Nom complet"
                  placeholder="Jean Dupont"
                  error={errors.displayName?.message}
                  icon={<User className="h-4 w-4" />}
                  {...register('displayName')}
                />

                <Input
                  type="email"
                  label="Email"
                  placeholder="jean.dupont@email.com"
                  error={errors.email?.message}
                  icon={<Mail className="h-4 w-4" />}
                  disabled
                  {...register('email')}
                />

                <Input
                  type="tel"
                  label="Téléphone (optionnel)"
                  placeholder="+33 6 12 34 56 78"
                  error={errors.phone?.message}
                  icon={<Phone className="h-4 w-4" />}
                  {...register('phone')}
                />

                <Button
                  type="submit"
                  fullWidth
                  size="lg"
                  isLoading={isSubmitting}
                >
                  <Save className="h-5 w-5 mr-2" />
                  Enregistrer les modifications
                </Button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Account Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <h3 className="text-xl font-display font-bold text-white mb-6">
            Mon activité
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-dark rounded-lg p-6">
              <p className="text-sm text-gray-400 mb-1">Favoris</p>
              <p className="text-3xl font-bold text-white">0</p>
            </div>
            <div className="glass-dark rounded-lg p-6">
              <p className="text-sm text-gray-400 mb-1">Demandes</p>
              <p className="text-3xl font-bold text-white">0</p>
            </div>
            <div className="glass-dark rounded-lg p-6">
              <p className="text-sm text-gray-400 mb-1">Rendez-vous</p>
              <p className="text-3xl font-bold text-white">0</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}