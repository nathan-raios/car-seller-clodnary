'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getCarById } from '@/lib/firebase/firestore';
import CarForm from '@/components/forms/CarForm';
import { PageLoader } from '@/components/ui/Loader';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Car } from '@/types';

interface Props {
  params: { id: string };
}

export default function EditCarPage({ params }: Props) {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const router = useRouter();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push('/login?redirect=/admin/vehicules');
    }
  }, [user, isAdmin, authLoading, router]);

  useEffect(() => {
    if (user && isAdmin) {
      loadCar();
    }
  }, [user, isAdmin, params.id]);

  async function loadCar() {
    try {
      const carData = await getCarById(params.id);
      if (carData) {
        setCar(carData);
      } else {
        router.push('/admin/vehicules');
      }
    } catch (error) {
      console.error('Error loading car:', error);
      router.push('/admin/vehicules');
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || loading) {
    return <PageLoader />;
  }

  if (!user || !isAdmin || !car) {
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
            Modifier le véhicule
          </h1>
          <p className="text-gray-400">
            {car.brand} {car.model} - {car.year}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <CarForm car={car} />
        </motion.div>
      </div>
    </div>
  );
}