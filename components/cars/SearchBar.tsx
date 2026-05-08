'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { useCarSearch } from '@/hooks/useCars';
import { formatPrice } from '@/lib/utils';
import Loader from '@/components/ui/Loader';

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const debouncedSearch = useDebounce(searchTerm, 300);
  const { results, loading } = useCarSearch(debouncedSearch);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClear = () => {
    setSearchTerm('');
    setIsFocused(false);
  };

  const handleSelectCar = (carId: string) => {
    router.push(`/vehicules/${carId}`);
    setSearchTerm('');
    setIsFocused(false);
  };

  return (
    <div ref={searchRef} className="relative w-full">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Rechercher un véhicule..."
          className="w-full h-10 pl-10 pr-10 rounded-md border border-dark-700 bg-dark-800 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
        />
        {searchTerm && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isFocused && searchTerm.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 glass-dark rounded-lg border border-dark-800 shadow-dark-lg max-h-96 overflow-y-auto z-50"
          >
            {loading ? (
              <div className="p-8 flex justify-center">
                <Loader size="sm" />
              </div>
            ) : results.length > 0 ? (
              <div className="py-2">
                {results.map((car) => (
                  <button
                    key={car.id}
                    onClick={() => handleSelectCar(car.id)}
                    className="w-full px-4 py-3 hover:bg-dark-800 transition-colors text-left flex items-center gap-3 group"
                  >
                    <div className="h-16 w-24 rounded-md overflow-hidden bg-dark-700 flex-shrink-0">
                      <img
                        src={car.images[0]}
                        alt={`${car.brand} ${car.model}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
                        {car.brand} {car.model}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {car.year} • {car.fuelType}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary-400">
                        {formatPrice(car.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-400">
                <Search className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Aucun véhicule trouvé</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}