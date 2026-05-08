'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface FavoritesContextType {
  favorites: string[];
  loading: boolean;
  addFavorite: (carId: string) => Promise<void>;
  removeFavorite: (carId: string) => Promise<void>;
  toggleFavorite: (carId: string) => Promise<void>;
  isFavorite: (carId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  loading: true,
  addFavorite: async () => {},
  removeFavorite: async () => {},
  toggleFavorite: async () => {},
  isFavorite: () => false,
});

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadFavorites();
    } else {
      setFavorites([]);
      setLoading(false);
    }
  }, [user]);

  async function loadFavorites() {
    if (!user) return;

    try {
      const q = query(
        collection(db, 'favorites'),
        where('userId', '==', user.uid)
      );
      const querySnapshot = await getDocs(q);
      const favoriteIds = querySnapshot.docs.map((doc) => doc.data().carId);
      setFavorites(favoriteIds);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addFavorite(carId: string) {
    if (!user) {
      toast.error('Vous devez être connecté pour ajouter des favoris');
      return;
    }

    try {
      await addDoc(collection(db, 'favorites'), {
        userId: user.uid,
        carId,
        createdAt: serverTimestamp(),
      });
      setFavorites((prev) => [...prev, carId]);
      toast.success('Ajouté aux favoris');
    } catch (error) {
      console.error('Error adding favorite:', error);
      toast.error("Erreur lors de l'ajout aux favoris");
    }
  }

  async function removeFavorite(carId: string) {
    if (!user) return;

    try {
      const q = query(
        collection(db, 'favorites'),
        where('userId', '==', user.uid),
        where('carId', '==', carId)
      );
      const querySnapshot = await getDocs(q);

      const deletePromises = querySnapshot.docs.map((docSnapshot) =>
        deleteDoc(doc(db, 'favorites', docSnapshot.id))
      );

      await Promise.all(deletePromises);
      setFavorites((prev) => prev.filter((id) => id !== carId));
      toast.success('Retiré des favoris');
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast.error('Erreur lors du retrait des favoris');
    }
  }

  async function toggleFavorite(carId: string) {
    if (isFavorite(carId)) {
      await removeFavorite(carId);
    } else {
      await addFavorite(carId);
    }
  }

  function isFavorite(carId: string): boolean {
    return favorites.includes(carId);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}