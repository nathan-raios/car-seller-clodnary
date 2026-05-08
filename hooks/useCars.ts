import { useState, useEffect } from 'react';
import { getCars, getFeaturedCars, searchCars } from '@/lib/firebase/firestore';
import type { Car, Filters } from '@/types';

export function useCars(filters?: Filters, pageSize = 12) {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCars();
  }, [filters, pageSize]);

  async function loadCars() {
    setLoading(true);
    setError(null);

    try {
      const data = await getCars(filters, pageSize);
      setCars(data);
    } catch (err) {
      setError('Erreur lors du chargement des véhicules');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return { cars, loading, error, refetch: loadCars };
}

export function useFeaturedCars(count = 6) {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedCars();
  }, [count]);

  async function loadFeaturedCars() {
    setLoading(true);
    try {
      const data = await getFeaturedCars(count);
      setCars(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return { cars, loading };
}

export function useCarSearch(searchTerm: string) {
  const [results, setResults] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchTerm.length < 2) {
      setResults([]);
      return;
    }

    search();
  }, [searchTerm]);

  async function search() {
    setLoading(true);
    try {
      const data = await searchCars(searchTerm);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return { results, loading };
}