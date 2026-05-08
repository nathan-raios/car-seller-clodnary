'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import CarForm from '@/components/forms/CarForm';
import { PageLoader } from '@/components/ui/Loader';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewCarPage() {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/login?redirect=/admin/vehicules/nouveau');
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
      <div className="container-custom max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/admin/vehicules"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la liste
          </Link>
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Ajouter un véhicule
          </h1>
          <p className="text-gray-400">
            Remplissez tous les champs pour créer une nouvelle annonce
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <CarForm />
        </motion.div>
      </div>
    </div>
  );
}