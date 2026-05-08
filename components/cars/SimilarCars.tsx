'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Car } from '@/types';
import { getSimilarCars } from '@/lib/firebase/firestore';
import CarCard from './CarCard';
import { SkeletonCard } from '@/components/ui/Skeleton';

interface SimilarCarsProps {
  carId: string;
  brand: string;
}

export default function SimilarCars({ carId, brand }: SimilarCarsProps) {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSimilarCars();
  }, [carId, brand]);

  async function loadSimilarCars() {
    setLoading(true);
    try {
      const similarCars = await getSimilarCars(carId, brand, 4);
      setCars(similarCars);
    } catch (error) {
      console.error('Error loading similar cars:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section className="py-12">
        <h2 className="text-3xl font-display font-bold text-white mb-8">
          Véhicules similaires
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (cars.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <h2 className="text-3xl font-display font-bold text-white mb-8">
        Véhicules similaires
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cars.map((car, index) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <CarCard car={car} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}