'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import CarTable from '@/components/admin/CarTable';
import { PageLoader } from '@/components/ui/Loader';

export default function AdminVehiculesPage() {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/login?redirect=/admin/vehicules');
    }
  }, [user, isAdmin, loading, router]);

  if (loading) {
    return <PageLoader />;
  }

  if (!user || !isAdmin) {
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
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Gestion des véhicules
          </h1>
          <p className="text-gray-400">
            Gérez tous vos véhicules en un seul endroit
          </p>
        </motion.div>

        <CarTable />
      </div>
    </div>
  );
}