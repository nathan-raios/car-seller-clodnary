'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import { carSchema } from '@/lib/validators';
import { createCar, updateCar } from '@/lib/firebase/firestore';
import { Car, CarType, FuelType, Transmission, Category } from '@/types';
import { BRANDS, FUEL_TYPES, TRANSMISSIONS, CATEGORIES, COLORS } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import ImageUpload from './ImageUpload';
import toast from 'react-hot-toast';
import { z } from 'zod';

type CarFormData = z.infer<typeof carSchema>;

interface CarFormProps {
  car?: Car;
}

const equipmentCategories = [
  { id: 'exterior', label: 'Extérieur' },
  { id: 'interior', label: 'Intérieur' },
  { id: 'safety', label: 'Sécurité' },
  { id: 'technology', label: 'Technologie' },
  { id: 'comfort', label: 'Confort' },
];

export default function CarForm({ car }: CarFormProps) {
  const router = useRouter();
  const [images, setImages] = useState<string[]>(car?.images || []);
  const [equipment, setEquipment] = useState(
    car?.equipment || {
      exterior: [],
      interior: [],
      safety: [],
      technology: [],
      comfort: [],
    }
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<CarFormData>({
    resolver: zodResolver(carSchema),
    defaultValues: car || {
      type: 'used',
      featured: false,
      available: true,
    },
  });

  const carType = watch('type');

  const onSubmit = async (data: CarFormData) => {
    if (images.length === 0) {
      toast.error('Veuillez ajouter au moins une image');
      return;
    }

    try {
      const carData = {
        ...data,
        images,
        equipment,
      };

      if (car?.id) {
        await updateCar(car.id, carData);
        toast.success('Véhicule mis à jour avec succès !');
      } else {
        await createCar(carData);
        toast.success('Véhicule créé avec succès !');
      }

      router.push('/admin/vehicules');
    } catch (error) {
      console.error('Error saving car:', error);
      toast.error('Une erreur est survenue');
    }
  };

  const addEquipmentItem = (category: string, item: string) => {
    if (!item.trim()) return;

    setEquipment((prev) => ({
      ...prev,
      [category]: [...prev[category as keyof typeof prev], item],
    }));
  };

  const removeEquipmentItem = (category: string, index: number) => {
    setEquipment((prev) => ({
      ...prev,
      [category]: prev[category as keyof typeof prev].filter((_, i) => i !== index),
    }));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Basic Information */}
      <div className="glass-dark rounded-lg p-6">
        <h3 className="text-xl font-display font-bold text-white mb-6">
          Informations générales
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Type"
            options={[
              { value: 'new', label: 'Neuf' },
              { value: 'used', label: 'Occasion' },
            ]}
            error={errors.type?.message}
            {...register('type')}
          />

          <Select
            label="Marque"
            options={[
              { value: '', label: 'Sélectionner une marque' },
              ...BRANDS.map((brand) => ({ value: brand, label: brand })),
            ]}
            error={errors.brand?.message}
            {...register('brand')}
          />

          <Input
            label="Modèle"
            placeholder="Série 5"
            error={errors.model?.message}
            {...register('model')}
          />

          <Input
            type="number"
            label="Année"
            placeholder="2024"
            error={errors.year?.message}
            {...register('year', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Prix (€)"
            placeholder="45000"
            error={errors.price?.message}
            {...register('price', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Kilométrage"
            placeholder="15000"
            error={errors.mileage?.message}
            {...register('mileage', { valueAsNumber: true })}
          />

          <Select
            label="Carburant"
            options={[
              { value: '', label: 'Sélectionner un carburant' },
              ...FUEL_TYPES.map((fuel) => ({ value: fuel.value, label: fuel.label })),
            ]}
            error={errors.fuelType?.message}
            {...register('fuelType')}
          />

          <Select
            label="Transmission"
            options={[
              { value: '', label: 'Sélectionner une transmission' },
              ...TRANSMISSIONS.map((trans) => ({ value: trans.value, label: trans.label })),
            ]}
            error={errors.transmission?.message}
            {...register('transmission')}
          />

          <Select
            label="Catégorie"
            options={[
              { value: '', label: 'Sélectionner une catégorie' },
              ...CATEGORIES.map((cat) => ({ value: cat.value, label: cat.label })),
            ]}
            error={errors.category?.message}
            {...register('category')}
          />

          <Select
            label="Couleur"
            options={[
              { value: '', label: 'Sélectionner une couleur' },
              ...COLORS.map((color) => ({ value: color.value, label: color.label })),
            ]}
            error={errors.color?.message}
            {...register('color')}
          />
        </div>

        <div className="mt-6 space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-dark-700 bg-dark-800 text-primary-400 focus:ring-2 focus:ring-primary-400"
              {...register('featured')}
            />
            <span className="text-sm text-gray-300">Véhicule à la une</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-dark-700 bg-dark-800 text-primary-400 focus:ring-2 focus:ring-primary-400"
              {...register('available')}
            />
            <span className="text-sm text-gray-300">Disponible</span>
          </label>
        </div>
      </div>

      {/* Specifications */}
      <div className="glass-dark rounded-lg p-6">
        <h3 className="text-xl font-display font-bold text-white mb-6">
          Spécifications techniques
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Moteur"
            placeholder="2.0 TDI"
            error={errors.specifications?.engine?.message}
            {...register('specifications.engine')}
          />

          <Input
            type="number"
            label="Puissance (ch)"
            placeholder="190"
            error={errors.specifications?.power?.message}
            {...register('specifications.power', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Couple (Nm)"
            placeholder="400"
            error={errors.specifications?.torque?.message}
            {...register('specifications.torque', { valueAsNumber: true })}
          />

          <Input
            type="number"
            step="0.1"
            label="0-100 km/h (s)"
            placeholder="7.5"
            error={errors.specifications?.acceleration?.message}
            {...register('specifications.acceleration', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Vitesse max (km/h)"
            placeholder="230"
            error={errors.specifications?.topSpeed?.message}
            {...register('specifications.topSpeed', { valueAsNumber: true })}
          />

          <Input
            type="number"
            step="0.1"
            label="Consommation ville (L/100km)"
            placeholder="6.5"
            error={errors.specifications?.consumption?.city?.message}
            {...register('specifications.consumption.city', { valueAsNumber: true })}
          />

          <Input
            type="number"
            step="0.1"
            label="Consommation route (L/100km)"
            placeholder="4.8"
            error={errors.specifications?.consumption?.highway?.message}
            {...register('specifications.consumption.highway', { valueAsNumber: true })}
          />

          <Input
            type="number"
            step="0.1"
            label="Consommation mixte (L/100km)"
            placeholder="5.5"
            error={errors.specifications?.consumption?.mixed?.message}
            {...register('specifications.consumption.mixed', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Émissions CO2 (g/km)"
            placeholder="145"
            error={errors.specifications?.co2Emissions?.message}
            {...register('specifications.co2Emissions', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Capacité réservoir (L)"
            placeholder="60"
            error={errors.specifications?.fuelTankCapacity?.message}
            {...register('specifications.fuelTankCapacity', { valueAsNumber: true })}
          />
        </div>
      </div>

      {/* Dimensions */}
      <div className="glass-dark rounded-lg p-6">
        <h3 className="text-xl font-display font-bold text-white mb-6">
          Dimensions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            type="number"
            label="Longueur (mm)"
            placeholder="4783"
            error={errors.dimensions?.length?.message}
            {...register('dimensions.length', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Largeur (mm)"
            placeholder="1868"
            error={errors.dimensions?.width?.message}
            {...register('dimensions.width', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Hauteur (mm)"
            placeholder="1466"
            error={errors.dimensions?.height?.message}
            {...register('dimensions.height', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Empattement (mm)"
            placeholder="2851"
            error={errors.dimensions?.wheelbase?.message}
            {...register('dimensions.wheelbase', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Capacité coffre (L)"
            placeholder="530"
            error={errors.dimensions?.trunkCapacity?.message}
            {...register('dimensions.trunkCapacity', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Poids (kg)"
            placeholder="1650"
            error={errors.dimensions?.weight?.message}
            {...register('dimensions.weight', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Nombre de places"
            placeholder="5"
            error={errors.dimensions?.seats?.message}
            {...register('dimensions.seats', { valueAsNumber: true })}
          />

          <Input
            type="number"
            label="Nombre de portes"
            placeholder="5"
            error={errors.dimensions?.doors?.message}
            {...register('dimensions.doors', { valueAsNumber: true })}
          />
        </div>
      </div>

      {/* Equipment */}
      <div className="glass-dark rounded-lg p-6">
        <h3 className="text-xl font-display font-bold text-white mb-6">
          Équipements
        </h3>
        <div className="space-y-6">
          {equipmentCategories.map((category) => (
            <EquipmentSection
              key={category.id}
              category={category.id}
              label={category.label}
              items={equipment[category.id as keyof typeof equipment]}
              onAdd={(item) => addEquipmentItem(category.id, item)}
              onRemove={(index) => removeEquipmentItem(category.id, index)}
            />
          ))}
        </div>
      </div>

      {/* Images */}
      <div className="glass-dark rounded-lg p-6">
        <h3 className="text-xl font-display font-bold text-white mb-6">
          Images
        </h3>
        <ImageUpload images={images} onChange={setImages} />
      </div>

      {/* Description */}
      <div className="glass-dark rounded-lg p-6">
        <h3 className="text-xl font-display font-bold text-white mb-6">
          Description
        </h3>
        <textarea
          rows={6}
          placeholder="Description détaillée du véhicule..."
          className="flex w-full rounded-md border border-dark-700 bg-dark-800 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent resize-none"
          {...register('description')}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-error">{errors.description.message}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          type="submit"
          size="lg"
          isLoading={isSubmitting}
          className="flex-1"
        >
          <Save className="h-5 w-5 mr-2" />
          {car ? 'Mettre à jour' : 'Créer le véhicule'}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => router.back()}
        >
          <X className="h-5 w-5 mr-2" />
          Annuler
        </Button>
      </div>
    </form>
  );
}

// Equipment Section Component
function EquipmentSection({
  category,
  label,
  items,
  onAdd,
  onRemove,
}: {
  category: string;
  label: string;
  items: string[];
  onAdd: (item: string) => void;
  onRemove: (index: number) => void;
}) {
  const [newItem, setNewItem] = useState('');

  const handleAdd = () => {
    onAdd(newItem);
    setNewItem('');
  };

  return (
    <div>
      <h4 className="font-semibold text-white mb-3">{label}</h4>
      <div className="flex gap-2 mb-3">
        <Input
          placeholder={`Ajouter ${label.toLowerCase()}...`}
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
        />
        <Button type="button" onClick={handleAdd}>
          Ajouter
        </Button>
      </div>
      {items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-dark-800 rounded-md px-3 py-1.5"
            >
              <span className="text-sm text-gray-300">{item}</span>
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="text-gray-500 hover:text-error transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}