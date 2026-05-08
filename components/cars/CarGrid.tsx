'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Car } from '@/types';
import CarCard from './CarCard';
import { SkeletonCard } from '@/components/ui/Skeleton';

interface CarGridProps {
  cars: Car[];
  loading?: boolean;
}

export default function CarGrid({ cars, loading }: CarGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-dark-800 mb-6">
          <svg
            className="h-10 w-10 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-display font-bold text-white mb-2">
          Aucun véhicule trouvé
        </h3>
        <p className="text-gray-400">
          Essayez de modifier vos critères de recherche
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {cars.map((car) => (
        <motion.div key={car.id} variants={itemVariants}>
          <CarCard car={car} />
        </motion.div>
      ))}
    </motion.div>
  );
}