'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, Mail, Phone, CheckCircle, Clock, XCircle } from 'lucide-react';
import {
  getDocs,
  collection,
  query,
  orderBy,
  updateDoc,
  doc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { formatDate } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import Loader from '@/components/ui/Loader';
import toast from 'react-hot-toast';

interface ContactRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  carId?: string;
  carName?: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Timestamp;
}

export default function RequestsList() {
  const [requests, setRequests] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState<ContactRequest | null>(null);
  const [detailsModal, setDetailsModal] = useState(false);

  useEffect(() => {
    loadRequests();
  }, []);

  async function loadRequests() {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'contactRequests'),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);

      const requestsData: ContactRequest[] = [];
      querySnapshot.forEach((doc) => {
        requestsData.push({ id: doc.id, ...doc.data() } as ContactRequest);
      });

      setRequests(requestsData);
    } catch (error) {
      console.error('Error loading requests:', error);
      toast.error('Erreur lors du chargement des demandes');
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, status: ContactRequest['status']) {
    try {
      await updateDoc(doc(db, 'contactRequests', id), { status });
      setRequests((prev) =>
        prev.map((req) => (req.id === id ? { ...req, status } : req))
      );
      toast.success('Statut mis à jour');
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Erreur lors de la mise à jour');
    }
  }

  const filteredRequests = requests.filter((req) => {
    if (activeTab === 'all') return true;
    return req.status === activeTab;
  });

  const statusConfig = {
    pending: {
      label: 'En attente',
      variant: 'warning' as const,
      icon: Clock,
    },
    in_progress: {
      label: 'En cours',
      variant: 'info' as const,
      icon: Clock,
    },
    completed: {
      label: 'Terminé',
      variant: 'success' as const,
      icon: CheckCircle,
    },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Total</p>
            <p className="text-2xl font-bold text-white">{requests.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">En attente</p>
            <p className="text-2xl font-bold text-warning">
              {requests.filter((r) => r.status === 'pending').length}
            </p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">En cours</p>
            <p className="text-2xl font-bold text-blue-400">
              {requests.filter((r) => r.status === 'in_progress').length}
            </p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Terminées</p>
            <p className="text-2xl font-bold text-success">
              {requests.filter((r) => r.status === 'completed').length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">Toutes ({requests.length})</TabsTrigger>
            <TabsTrigger value="pending">
              En attente ({requests.filter((r) => r.status === 'pending').length})
            </TabsTrigger>
            <TabsTrigger value="in_progress">
              En cours ({requests.filter((r) => r.status === 'in_progress').length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Terminées ({requests.filter((r) => r.status === 'completed').length})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Requests List */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="glass-dark rounded-lg p-12 text-center">
              <p className="text-gray-400">Aucune demande trouvée</p>
            </div>
          ) : (
            filteredRequests.map((request, index) => {
              const config = statusConfig[request.status];
              const StatusIcon = config.icon;

              return (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-dark rounded-lg p-6 hover:shadow-gold transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <Badge variant={config.variant}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {config.label}
                        </Badge>
                        {request.carName && (
                          <Badge variant="default">{request.carName}</Badge>
                        )}
                      </div>

                      <h4 className="text-lg font-semibold text-white mb-2">
                        {request.name}
                      </h4>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <a
                            href={`mailto:${request.email}`}
                            className="hover:text-primary-400 transition-colors"
                          >
                            {request.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <a
                            href={`tel:${request.phone}`}
                            className="hover:text-primary-400 transition-colors"
                          >
                            {request.phone}
                          </a>
                        </div>
                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {formatDate(request.createdAt.toDate())}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedRequest(request);
                          setDetailsModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Détails
                      </Button>

                      {request.status !== 'completed' && (
                        <Button
                          variant="dark"
                          size="sm"
                          onClick={() =>
                            updateStatus(
                              request.id,
                              request.status === 'pending'
                                ? 'in_progress'
                                : 'completed'
                            )
                          }
                        >
                          {request.status === 'pending'
                            ? 'Traiter'
                            : 'Marquer terminé'}
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={detailsModal}
        onClose={() => setDetailsModal(false)}
        title="Détails de la demande"
        size="lg"
      >
        {selectedRequest && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Nom</p>
                <p className="text-white font-medium">{selectedRequest.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Statut</p>
                <Badge variant={statusConfig[selectedRequest.status].variant}>
                  {statusConfig[selectedRequest.status].label}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Email</p>
                <a
                  href={`mailto:${selectedRequest.email}`}
                  className="text-primary-400 hover:underline"
                >
                  {selectedRequest.email}
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Téléphone</p>
                <a
                  href={`tel:${selectedRequest.phone}`}
                  className="text-primary-400 hover:underline"
                >
                  {selectedRequest.phone}
                </a>
              </div>
              {selectedRequest.carName && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-400 mb-1">Véhicule concerné</p>
                  <p className="text-white font-medium">{selectedRequest.carName}</p>
                </div>
              )}
              <div className="md:col-span-2">
                <p className="text-sm text-gray-400 mb-1">Date de la demande</p>
                <p className="text-white">
                  {formatDate(selectedRequest.createdAt.toDate())}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-400 mb-2">Message</p>
              <div className="glass-dark rounded-lg p-4 border border-dark-700">
                <p className="text-gray-300 whitespace-pre-line">
                  {selectedRequest.message}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              {selectedRequest.status === 'pending' && (
                <Button
                  fullWidth
                  onClick={() => {
                    updateStatus(selectedRequest.id, 'in_progress');
                    setDetailsModal(false);
                  }}
                >
                  Marquer en cours
                </Button>
              )}
              {selectedRequest.status === 'in_progress' && (
                <Button
                  fullWidth
                  variant="success"
                  onClick={() => {
                    updateStatus(selectedRequest.id, 'completed');
                    setDetailsModal(false);
                  }}
                >
                  Marquer terminé
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}