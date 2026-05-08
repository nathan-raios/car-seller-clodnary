'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Filter, ChevronDown } from 'lucide-react';
import { Filters } from '@/types';
import { BRANDS, FUEL_TYPES, TRANSMISSIONS } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Input from '@/components/ui/Input';
import { cn } from '@/lib/utils';

interface CarFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onReset: () => void;
}

export default function CarFilters({
  filters,
  onFiltersChange,
  onReset,
}: CarFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'type',
    'price',
    'brand',
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const updateFilter = (key: keyof Filters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleFuelType = (fuelType: string) => {
    const current = filters.fuelType || [];
    const updated = current.includes(fuelType as any)
      ? current.filter((f) => f !== fuelType)
      : [...current, fuelType as any];
    updateFilter('fuelType', updated);
  };

  const FilterSection = ({
    title,
    id,
    children,
  }: {
    title: string;
    id: string;
    children: React.ReactNode;
  }) => {
    const isExpanded = expandedSections.includes(id);

    return (
      <div className="border-b border-dark-800 last:border-0">
        <button
          onClick={() => toggleSection(id)}
          className="w-full flex items-center justify-between py-4 text-left hover:text-primary-400 transition-colors"
        >
          <span className="font-semibold text-white">{title}</span>
          <ChevronDown
            className={cn(
              'h-5 w-5 transition-transform',
              isExpanded && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden pb-4"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const FiltersContent = () => (
    <div className="space-y-1">
      {/* Type */}
      <FilterSection title="Type de véhicule" id="type">
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: 'all', label: 'Tous' },
            { value: 'new', label: 'Neuf' },
            { value: 'used', label: 'Occasion' },
          ].map((type) => (
            <button
              key={type.value}
              onClick={() => updateFilter('type', type.value)}
              className={cn(
                'py-2 px-3 rounded-md text-sm font-medium transition-all',
                filters.type === type.value
                  ? 'bg-gradient-gold text-white'
                  : 'bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700'
              )}
            >
              {type.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Prix" id="price">
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) =>
              updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)
            }
          />
          <Input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) =>
              updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)
            }
          />
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection title="Marque" id="brand">
        <Select
          options={[
            { value: '', label: 'Toutes les marques' },
            ...BRANDS.map((brand) => ({ value: brand, label: brand })),
          ]}
          value={filters.brand || ''}
          onChange={(e) => updateFilter('brand', e.target.value || undefined)}
        />
      </FilterSection>

      {/* Year */}
      <FilterSection title="Année" id="year">
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="number"
            placeholder="De"
            value={filters.minYear || ''}
            onChange={(e) =>
              updateFilter('minYear', e.target.value ? Number(e.target.value) : undefined)
            }
          />
          <Input
            type="number"
            placeholder="À"
            value={filters.maxYear || ''}
            onChange={(e) =>
              updateFilter('maxYear', e.target.value ? Number(e.target.value) : undefined)
            }
          />
        </div>
      </FilterSection>

      {/* Fuel Type */}
      <FilterSection title="Carburant" id="fuel">
        <div className="space-y-2">
          {FUEL_TYPES.map((fuel) => (
            <label
              key={fuel.value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={(filters.fuelType || []).includes(fuel.value as any)}
                onChange={() => toggleFuelType(fuel.value)}
                className="h-4 w-4 rounded border-dark-700 bg-dark-800 text-primary-400 focus:ring-2 focus:ring-primary-400 focus:ring-offset-0"
              />
              <span className="text-sm text-gray-400 group-hover:text-white transition-colors capitalize">
                {fuel.label}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Transmission */}
      <FilterSection title="Transmission" id="transmission">
        <div className="grid grid-cols-2 gap-2">
          {TRANSMISSIONS.map((trans) => (
            <button
              key={trans.value}
              onClick={() =>
                updateFilter(
                  'transmission',
                  filters.transmission === trans.value ? undefined : trans.value
                )
              }
              className={cn(
                'py-2 px-3 rounded-md text-sm font-medium transition-all capitalize',
                filters.transmission === trans.value
                  ? 'bg-gradient-gold text-white'
                  : 'bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700'
              )}
            >
              {trans.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Reset Button */}
      <div className="pt-4">
        <Button
          variant="outline"
          fullWidth
          onClick={onReset}
          size="sm"
        >
          <X className="h-4 w-4 mr-2" />
          Réinitialiser
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          fullWidth
          onClick={() => setMobileOpen(true)}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filtres
        </Button>
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:block glass-dark rounded-lg p-6 sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-display font-bold text-white">
            Filtres
          </h3>
        </div>
        <FiltersContent />
      </div>

      {/* Mobile Filters Modal */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-dark-900 z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-display font-bold text-white">
                    Filtres
                  </h3>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <FiltersContent />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}