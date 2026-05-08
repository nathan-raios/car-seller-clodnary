'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import DashboardStats from '@/components/admin/DashboardStats';
import { PageLoader } from '@/components/ui/Loader';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const monthlyData = [
  { month: 'Jan', ventes: 12, demandes: 45 },
  { month: 'Fév', ventes: 19, demandes: 52 },
  { month: 'Mar', ventes: 15, demandes: 48 },
  { month: 'Avr', ventes: 22, demandes: 61 },
  { month: 'Mai', ventes: 18, demandes: 55 },
  { month: 'Jun', ventes: 25, demandes: 68 },
];

export default function AdminDashboard() {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/login?redirect=/admin');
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-400">
            Bienvenue, {user.displayName || 'Admin'}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mb-12">
          <DashboardStats />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Ventes mensuelles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-dark rounded-lg p-6"
          >
            <h3 className="text-xl font-display font-bold text-white mb-6">
              Ventes mensuelles
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2f3035" />
                <XAxis dataKey="month" stroke="#9ea1aa" />
                <YAxis stroke="#9ea1aa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1f',
                    border: '1px solid #2f3035',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="ventes" fill="#c4a561" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Demandes mensuelles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-dark rounded-lg p-6"
          >
            <h3 className="text-xl font-display font-bold text-white mb-6">
              Demandes de contact
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2f3035" />
                <XAxis dataKey="month" stroke="#9ea1aa" />
                <YAxis stroke="#9ea1aa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1f',
                    border: '1px solid #2f3035',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="demandes"
                  stroke="#c4a561"
                  strokeWidth={2}
                  dot={{ fill: '#c4a561' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-display font-bold text-white mb-6">
            Actions rapides
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Ajouter un véhicule',
                description: 'Créer une nouvelle annonce',
                href: '/admin/vehicules/nouveau',
                icon: '🚗',
              },
              {
                title: 'Gérer les véhicules',
                description: 'Modifier ou supprimer',
                href: '/admin/vehicules',
                icon: '📋',
              },
              {
                title: 'Demandes',
                description: 'Voir les demandes de contact',
                href: '/admin/demandes',
                icon: '📧',
              },
              {
                title: 'Rendez-vous',
                description: 'Gérer les RDV clients',
                href: '/admin/rendez-vous',
                icon: '📅',
              },
            ].map((action, index) => (
              <a
                key={action.title}
                href={action.href}
                className="glass-dark rounded-lg p-6 hover:shadow-gold transition-all group"
              >
                <div className="text-4xl mb-3">{action.icon}</div>
                <h4 className="font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">
                  {action.title}
                </h4>
                <p className="text-sm text-gray-400">{action.description}</p>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}