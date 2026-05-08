'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCars } from '@/hooks/useCars';
import { Filters } from '@/types';
import CarFilters from '@/components/cars/CarFilters';
import CarGrid from '@/components/cars/CarGrid';
import { Award } from 'lucide-react';

export default function OccasionsPage() {
  const [filters, setFilters] = useState<Filters>({ type: 'used' });
  const { cars, loading } = useCars(filters);

  const handleResetFilters = () => {
    setFilters({ type: 'used' });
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
          <div className="inline-flex items-center gap-2 bg-dark-800 border border-primary-400/30 text-primary-400 px-4 py-2 rounded-full mb-4">
            <Award className="h-5 w-5" />
            <span className="font-semibold">Occasions Certifiées</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Véhicules d'Occasion Premium
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Des véhicules soigneusement sélectionnés, contrôlés et garantis
            AutoPrestige
          </p>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto"
        >
          {[
            { label: 'Contrôle 100 points', icon: '✓' },
            { label: 'Garantie 12 mois', icon: '🛡️' },
            { label: 'Historique complet', icon: '📋' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="glass-dark rounded-lg p-4 text-center"
            >
              <span className="text-2xl mb-2 block">{badge.icon}</span>
              <p className="text-sm text-gray-300">{badge.label}</p>
            </div>
          ))}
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
                      ? 'véhicules d\'occasion disponibles'
                      : 'véhicule d\'occasion disponible'}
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