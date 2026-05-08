'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCars } from '@/hooks/useCars';
import { Filters } from '@/types';
import CarFilters from '@/components/cars/CarFilters';
import CarGrid from '@/components/cars/CarGrid';
import { Sparkles } from 'lucide-react';

export default function NeuvesPage() {
  const [filters, setFilters] = useState<Filters>({ type: 'new' });
  const { cars, loading } = useCars(filters);

  const handleResetFilters = () => {
    setFilters({ type: 'new' });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-gold text-white px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-5 w-5" />
            <span className="font-semibold">Véhicules Neufs</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Découvrez Nos Nouveautés
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Les derniers modèles des plus grandes marques premium, garantis
            constructeur
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <CarFilters
              filters={filters}
              onFiltersChange={setFilters}
              onReset={handleResetFilters}
            />
          </aside>

          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-gray-400">
                {loading ? (
                  'Chargement...'
                ) : (
                  <>
                    <span className="text-white font-semibold">{cars.length}</span>{' '}
                    {cars.length > 1
                      ? 'véhicules neufs disponibles'
                      : 'véhicule neuf disponible'}
                  </>
                )}
              </p>
            </div>

            <CarGrid cars={cars} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}