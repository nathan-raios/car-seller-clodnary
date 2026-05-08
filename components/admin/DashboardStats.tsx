'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Users, MessageSquare, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { collection, query, where, getDocs, getCountFromServer } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { formatNumber, formatPrice } from '@/lib/utils';
import Loader from '@/components/ui/Loader';

interface Stat {
  id: string;
  label: string;
  value: number;
  change: number;
  icon: any;
  color: string;
  prefix?: string;
  suffix?: string;
}

export default function DashboardStats() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      // Total cars
      const carsSnapshot = await getCountFromServer(collection(db, 'cars'));
      const totalCars = carsSnapshot.data().count;

      // New cars
      const newCarsQuery = query(collection(db, 'cars'), where('type', '==', 'new'));
      const newCarsSnapshot = await getCountFromServer(newCarsQuery);
      const newCars = newCarsSnapshot.data().count;

      // Pending requests
      const pendingRequestsQuery = query(
        collection(db, 'contactRequests'),
        where('status', '==', 'pending')
      );
      const pendingRequestsSnapshot = await getCountFromServer(pendingRequestsQuery);
      const pendingRequests = pendingRequestsSnapshot.data().count;

      // Appointments this month
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const appointmentsQuery = query(
        collection(db, 'appointments'),
        where('createdAt', '>=', startOfMonth)
      );
      const appointmentsSnapshot = await getDocs(appointmentsQuery);
      const monthlyAppointments = appointmentsSnapshot.size;

      const statsData: Stat[] = [
        {
          id: 'total-cars',
          label: 'Total véhicules',
          value: totalCars,
          change: 12,
          icon: Car,
          color: 'text-primary-400',
        },
        {
          id: 'new-cars',
          label: 'Véhicules neufs',
          value: newCars,
          change: 8,
          icon: Car,
          color: 'text-blue-400',
        },
        {
          id: 'pending-requests',
          label: 'Demandes en attente',
          value: pendingRequests,
          change: -5,
          icon: MessageSquare,
          color: 'text-warning',
        },
        {
          id: 'monthly-appointments',
          label: 'RDV ce mois',
          value: monthlyAppointments,
          change: 15,
          icon: Calendar,
          color: 'text-success',
        },
      ];

      setStats(statsData);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-dark rounded-lg p-6 h-32 flex items-center justify-center">
            <Loader size="sm" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.change >= 0 ? TrendingUp : TrendingDown;

        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-dark rounded-lg p-6 hover:shadow-gold transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-dark-800`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div
                className={`flex items-center gap-1 text-sm ${
                  stat.change >= 0 ? 'text-success' : 'text-error'
                }`}
              >
                <TrendIcon className="h-4 w-4" />
                <span>{Math.abs(stat.change)}%</span>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-white">
                {stat.prefix}
                {formatNumber(stat.value)}
                {stat.suffix}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}