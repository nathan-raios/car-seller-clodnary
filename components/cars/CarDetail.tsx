'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Gauge,
  Fuel,
  Settings,
  Users,
  Palette,
  Award,
  Shield,
  Heart,
  Share2,
  Phone,
  Mail,
} from 'lucide-react';
import { Car } from '@/types';
import { formatPrice, formatNumber } from '@/lib/utils';
import { useFavorites } from '@/context/FavoritesContext';
import CarGallery from './CarGallery';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface CarDetailProps {
  car: Car;
}

export default function CarDetail({ car }: CarDetailProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(car.id);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${car.brand} ${car.model}`,
          text: `Découvrez ce ${car.brand} ${car.model} sur AutoPrestige`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Lien copié dans le presse-papiers');
    }
  };

  const mainSpecs = [
    { icon: Calendar, label: 'Année', value: car.year },
    { icon: Gauge, label: 'Kilométrage', value: `${formatNumber(car.mileage)} km` },
    { icon: Fuel, label: 'Carburant', value: car.fuelType },
    { icon: Settings, label: 'Transmission', value: car.transmission },
    { icon: Users, label: 'Places', value: car.dimensions.seats },
    { icon: Palette, label: 'Couleur', value: car.color },
  ];

  const technicalSpecs = [
    { label: 'Moteur', value: car.specifications.engine },
    { label: 'Puissance', value: `${car.specifications.power} ch` },
    { label: 'Couple', value: `${car.specifications.torque} Nm` },
    { label: '0-100 km/h', value: `${car.specifications.acceleration}s` },
    { label: 'Vitesse max', value: `${car.specifications.topSpeed} km/h` },
    { label: 'Consommation mixte', value: `${car.specifications.consumption.mixed} L/100km` },
    { label: 'Émissions CO2', value: `${car.specifications.co2Emissions} g/km` },
    { label: 'Réservoir', value: `${car.specifications.fuelTankCapacity} L` },
  ];

  const dimensions = [
    { label: 'Longueur', value: `${car.dimensions.length} mm` },
    { label: 'Largeur', value: `${car.dimensions.width} mm` },
    { label: 'Hauteur', value: `${car.dimensions.height} mm` },
    { label: 'Empattement', value: `${car.dimensions.wheelbase} mm` },
    { label: 'Coffre', value: `${car.dimensions.trunkCapacity} L` },
    { label: 'Poids', value: `${car.dimensions.weight} kg` },
    { label: 'Portes', value: car.dimensions.doors },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Badge variant={car.type === 'new' ? 'new' : 'used'}>
              {car.type === 'new' ? 'NEUF' : 'OCCASION'}
            </Badge>
            {car.featured && <Badge variant="default">⭐ À LA UNE</Badge>}
            {car.available ? (
              <Badge variant="success">Disponible</Badge>
            ) : (
              <Badge variant="error">Vendu</Badge>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
            {car.brand} {car.model}
          </h1>
          <p className="text-gray-400 text-lg">{car.year}</p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3">
          <div className="text-4xl md:text-5xl font-bold gradient-text">
            {formatPrice(car.price)}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => toggleFavorite(car.id)}
            >
              <Heart
                className={cn('h-5 w-5', favorite && 'fill-current text-error')}
              />
            </Button>
            <Button variant="outline" size="icon" onClick={handleShare}>
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <CarGallery images={car.images} alt={`${car.brand} ${car.model}`} />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Specs */}
          <div className="glass-dark rounded-lg p-6">
            <h3 className="text-2xl font-display font-bold text-white mb-6">
              Caractéristiques principales
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {mainSpecs.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex flex-col items-center text-center p-4 rounded-lg bg-dark-800/50 hover:bg-dark-800 transition-colors"
                  >
                    <Icon className="h-8 w-8 text-primary-400 mb-3" />
                    <span className="text-sm text-gray-400 mb-1">{spec.label}</span>
                    <span className="font-semibold text-white capitalize">
                      {spec.value}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="description">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="technical">Technique</TabsTrigger>
              <TabsTrigger value="dimensions">Dimensions</TabsTrigger>
              <TabsTrigger value="equipment">Équipements</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="glass-dark rounded-lg p-6">
              <h3 className="text-xl font-display font-bold text-white mb-4">
                Description
              </h3>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {car.description}
              </p>
            </TabsContent>

            <TabsContent value="technical" className="glass-dark rounded-lg p-6">
              <h3 className="text-xl font-display font-bold text-white mb-4">
                Spécifications techniques
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {technicalSpecs.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-3 border-b border-dark-800 last:border-0"
                  >
                    <span className="text-gray-400">{spec.label}</span>
                    <span className="text-white font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="dimensions" className="glass-dark rounded-lg p-6">
              <h3 className="text-xl font-display font-bold text-white mb-4">
                Dimensions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dimensions.map((dim, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-3 border-b border-dark-800 last:border-0"
                  >
                    <span className="text-gray-400">{dim.label}</span>
                    <span className="text-white font-semibold">{dim.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="equipment" className="glass-dark rounded-lg p-6">
              <div className="space-y-6">
                {Object.entries(car.equipment).map(([category, items]) => (
                  <div key={category}>
                    <h4 className="text-lg font-semibold text-white mb-3 capitalize">
                      {category === 'exterior'
                        ? 'Extérieur'
                        : category === 'interior'
                        ? 'Intérieur'
                        : category === 'safety'
                        ? 'Sécurité'
                        : category === 'technology'
                        ? 'Technologie'
                        : 'Confort'}
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {items.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-center gap-2 text-gray-300"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Contact */}
        <div className="space-y-6">
          {/* Contact Card */}
          <div className="glass-dark rounded-lg p-6 sticky top-24">
            <h3 className="text-xl font-display font-bold text-white mb-6">
              Intéressé par ce véhicule ?
            </h3>

            <div className="space-y-4">
              <Link href={`/contact?car=${car.id}`}>
                <Button fullWidth size="lg">
                  <Mail className="h-5 w-5 mr-2" />
                  Demander des informations
                </Button>
              </Link>

              <a href="tel:+33123456789">
                <Button variant="outline" fullWidth size="lg">
                  <Phone className="h-5 w-5 mr-2" />
                  Appeler maintenant
                </Button>
              </a>

              <Link href={`/contact?car=${car.id}&type=appointment`}>
                <Button variant="dark" fullWidth size="lg">
                  Réserver un essai
                </Button>
              </Link>
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-dark-800 space-y-4">
              {car.warranty && (
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-primary-400 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Garantie</p>
                    <p className="text-sm text-gray-400">
                      {car.warranty.duration} mois ou {formatNumber(car.warranty.mileage)} km
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-primary-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Certification</p>
                  <p className="text-sm text-gray-400">
                    Véhicule certifié et contrôlé
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}