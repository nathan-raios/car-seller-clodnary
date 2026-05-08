'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Calendar,
  Gauge,
  Fuel,
  Settings,
  Heart,
  Eye,
} from 'lucide-react';
import { Car } from '@/types';
import { useFavorites } from '@/context/FavoritesContext';
import { formatPrice, formatNumber } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(car.id);

  const specs = [
    { icon: Calendar, label: car.year.toString() },
    { icon: Gauge, label: `${formatNumber(car.mileage)} km` },
    { icon: Fuel, label: car.fuelType },
    { icon: Settings, label: car.transmission },
  ];

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <div className="bg-dark-900 rounded-lg border border-dark-800 overflow-hidden card-hover">
        {/* Image */}
        <div className="relative aspect-car overflow-hidden">
          <Image
            src={car.images[0]}
            alt={`${car.brand} ${car.model}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <Badge variant={car.type === 'new' ? 'new' : 'used'}>
              {car.type === 'new' ? 'NEUF' : 'OCCASION'}
            </Badge>
            {car.featured && (
              <Badge variant="default">
                ⭐ À LA UNE
              </Badge>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(car.id);
            }}
            className={cn(
              'absolute top-4 right-4 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300',
              'backdrop-blur-sm border',
              favorite
                ? 'bg-error/90 border-error text-white'
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            )}
          >
            <Heart
              className={cn('h-5 w-5', favorite && 'fill-current')}
            />
          </button>

          {/* Quick View Button */}
          <Link
            href={`/vehicules/${car.id}`}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
          >
            <Button size="sm" className="shadow-lg">
              <Eye className="h-4 w-4 mr-2" />
              Voir les détails
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <Link href={`/vehicules/${car.id}`}>
            <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
              {car.brand} {car.model}
            </h3>
          </Link>

          {/* Price */}
          <div className="mb-4">
            <span className="text-3xl font-bold gradient-text">
              {formatPrice(car.price)}
            </span>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {specs.map((spec, index) => {
              const Icon = spec.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-400 text-sm"
                >
                  <Icon className="h-4 w-4 text-primary-400" />
                  <span className="capitalize">{spec.label}</span>
                </div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="border-t border-dark-800 my-4" />

          {/* Actions */}
          <div className="flex gap-2">
            <Link href={`/vehicules/${car.id}`} className="flex-1">
              <Button variant="outline" fullWidth size="sm">
                Détails
              </Button>
            </Link>
            <Link href={`/contact?car=${car.id}`} className="flex-1">
              <Button fullWidth size="sm">
                Contact
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}