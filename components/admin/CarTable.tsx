'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Edit, Trash2, Eye, Search } from 'lucide-react';
import { getDocs, collection, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Car } from '@/types';
import { formatPrice, formatNumber } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Loader from '@/components/ui/Loader';
import toast from 'react-hot-toast';

export default function CarTable() {
  const [cars, setCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; car: Car | null }>({
    open: false,
    car: null,
  });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadCars();
  }, []);

  useEffect(() => {
    filterCars();
  }, [searchTerm, cars]);

  async function loadCars() {
    setLoading(true);
    try {
      const q = query(collection(db, 'cars'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);

      const carsData: Car[] = [];
      querySnapshot.forEach((doc) => {
        carsData.push({ id: doc.id, ...doc.data() } as Car);
      });

      setCars(carsData);
      setFilteredCars(carsData);
    } catch (error) {
      console.error('Error loading cars:', error);
      toast.error('Erreur lors du chargement des véhicules');
    } finally {
      setLoading(false);
    }
  }

  function filterCars() {
    if (!searchTerm.trim()) {
      setFilteredCars(cars);
      return;
    }

    const search = searchTerm.toLowerCase();
    const filtered = cars.filter(
      (car) =>
        car.brand.toLowerCase().includes(search) ||
        car.model.toLowerCase().includes(search) ||
        `${car.brand} ${car.model}`.toLowerCase().includes(search)
    );

    setFilteredCars(filtered);
  }

  async function handleDelete() {
    if (!deleteModal.car) return;

    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'cars', deleteModal.car.id));
      setCars((prev) => prev.filter((c) => c.id !== deleteModal.car!.id));
      toast.success('Véhicule supprimé avec succès');
      setDeleteModal({ open: false, car: null });
    } catch (error) {
      console.error('Error deleting car:', error);
      toast.error('Erreur lors de la suppression');
    } finally {
      setDeleting(false);
    }
  }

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
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Rechercher un véhicule..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <Link href="/admin/vehicules/nouveau">
            <Button>Ajouter un véhicule</Button>
          </Link>
        </div>

        {/* Table */}
        <div className="glass-dark rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-800 border-b border-dark-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Véhicule
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Prix
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Année
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Km
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Statut
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-800">
                {filteredCars.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                      Aucun véhicule trouvé
                    </td>
                  </tr>
                ) : (
                  filteredCars.map((car) => (
                    <motion.tr
                      key={car.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-dark-800/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-16 w-24 rounded-md overflow-hidden bg-dark-800 flex-shrink-0">
                            <Image
                              src={car.images[0]}
                              alt={`${car.brand} ${car.model}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-white">
                              {car.brand} {car.model}
                            </p>
                            <p className="text-sm text-gray-400">{car.fuelType}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={car.type === 'new' ? 'new' : 'used'}>
                          {car.type === 'new' ? 'NEUF' : 'OCCASION'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-primary-400">
                          {formatPrice(car.price)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-300">{car.year}</td>
                      <td className="px-6 py-4 text-gray-300">
                        {formatNumber(car.mileage)} km
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <Badge variant={car.available ? 'success' : 'error'}>
                            {car.available ? 'Disponible' : 'Vendu'}
                          </Badge>
                          {car.featured && (
                            <Badge variant="default" className="text-xs">
                              À la une
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/vehicules/${car.id}`} target="_blank">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={`/admin/vehicules/${car.id}/edit`}>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteModal({ open: true, car })}
                          >
                            <Trash2 className="h-4 w-4 text-error" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Total véhicules</p>
            <p className="text-2xl font-bold text-white">{cars.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Disponibles</p>
            <p className="text-2xl font-bold text-success">
              {cars.filter((c) => c.available).length}
            </p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">À la une</p>
            <p className="text-2xl font-bold text-primary-400">
              {cars.filter((c) => c.featured).length}
            </p>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, car: null })}
        title="Confirmer la suppression"
      >
        <div className="space-y-4">
          <p className="text-gray-300">
            Êtes-vous sûr de vouloir supprimer ce véhicule ?
          </p>
          {deleteModal.car && (
            <div className="glass-dark rounded-lg p-4 border border-error/20">
              <p className="font-semibold text-white">
                {deleteModal.car.brand} {deleteModal.car.model}
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {deleteModal.car.year} • {formatPrice(deleteModal.car.price)}
              </p>
            </div>
          )}
          <p className="text-sm text-gray-400">
            Cette action est irréversible.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              fullWidth
              onClick={() => setDeleteModal({ open: false, car: null })}
              disabled={deleting}
            >
              Annuler
            </Button>
            <Button
              variant="danger"
              fullWidth
              onClick={handleDelete}
              isLoading={deleting}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Supprimer
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}