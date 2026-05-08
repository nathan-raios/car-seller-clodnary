'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useFavorites } from '@/context/FavoritesContext';
import { getDocument } from '@/lib/firebase/firestore';
import CarGrid from '@/components/cars/CarGrid';
import { PageLoader } from '@/components/ui/Loader';
import { Car } from '@/types';

export default function FavorisPage() {
  const { user, loading: authLoading } = useAuth();
  const { favorites, loading: favLoading } = useFavorites();
  const router = useRouter();
  const [favoriteCars, setFavoriteCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/profil/favoris');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user && !favLoading) {
      loadFavoriteCars();
    }
  }, [user, favorites, favLoading]);

  async function loadFavoriteCars() {
    setLoading(true);
    try {
      const carPromises = favorites.map((carId) =>
        getDocument<Car>('cars', carId)
      );
      const cars = await Promise.all(carPromises);
      setFavoriteCars(cars.filter((car) => car !== null) as Car[]);
    } catch (error) {
      console.error('Error loading favorite cars:', error);
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || loading) {
    return <PageLoader />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-error/20">
              <Heart className="h-6 w-6 text-error fill-current" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold text-white">
                Mes favoris
              </h1>
              <p className="text-gray-400">
                {favoriteCars.length}{' '}
                {favoriteCars.length > 1 ? 'véhicules' : 'véhicule'} en favoris
              </p>
            </div>
          </div>
        </motion.div>

        {favoriteCars.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-dark-800 mb-6">
              <Heart className="h-10 w-10 text-gray-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              Aucun favori pour le moment
            </h3>
            <p className="text-gray-400 mb-6">
              Ajoutez des véhicules à vos favoris pour les retrouver facilement
            </p>
            <a
              href="/vehicules"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-gradient-gold text-white font-medium hover:shadow-gold-lg transition-all"
            >
              Découvrir nos véhicules
            </a>
          </motion.div>
        ) : (
          <CarGrid cars={favoriteCars} loading={false} />
        )}
      </div>
    </div>
  );
}