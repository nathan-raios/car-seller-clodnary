import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  DocumentData,
  QueryConstraint,
  serverTimestamp,
  WhereFilterOp,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type { Car, Filters } from '@/types';

// Generic CRUD Operations

export async function createDocument<T extends DocumentData>(
  collectionName: string,
  data: T
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating document:', error);
    throw new Error('Erreur lors de la création du document');
  }
}

export async function getDocument<T>(
  collectionName: string,
  id: string
): Promise<T | null> {
  try {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as T;
    }
    return null;
  } catch (error) {
    console.error('Error getting document:', error);
    throw new Error('Erreur lors de la récupération du document');
  }
}

export async function updateDocument<T extends Partial<DocumentData>>(
  collectionName: string,
  id: string,
  data: T
): Promise<void> {
  try {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating document:', error);
    throw new Error('Erreur lors de la mise à jour du document');
  }
}

export async function deleteDocument(
  collectionName: string,
  id: string
): Promise<void> {
  try {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting document:', error);
    throw new Error('Erreur lors de la suppression du document');
  }
}

// Car-specific functions

export async function getCars(filters?: Filters, pageSize = 12): Promise<Car[]> {
  try {
    const constraints: QueryConstraint[] = [];

    if (filters) {
      if (filters.type && filters.type !== 'all') {
        constraints.push(where('type', '==', filters.type));
      }

      if (filters.brand) {
        constraints.push(where('brand', '==', filters.brand));
      }

      if (filters.model) {
        constraints.push(where('model', '==', filters.model));
      }

      if (filters.fuelType && filters.fuelType.length > 0) {
        constraints.push(where('fuelType', 'in', filters.fuelType));
      }

      if (filters.transmission) {
        constraints.push(where('transmission', '==', filters.transmission));
      }

      if (filters.minPrice !== undefined) {
        constraints.push(where('price', '>=', filters.minPrice));
      }

      if (filters.maxPrice !== undefined) {
        constraints.push(where('price', '<=', filters.maxPrice));
      }

      if (filters.minYear) {
        constraints.push(where('year', '>=', filters.minYear));
      }

      if (filters.maxYear) {
        constraints.push(where('year', '<=', filters.maxYear));
      }
    }

    constraints.push(orderBy('createdAt', 'desc'));
    constraints.push(limit(pageSize));

    const q = query(collection(db, 'cars'), ...constraints);
    const querySnapshot = await getDocs(q);

    const cars: Car[] = [];
    querySnapshot.forEach((doc) => {
      cars.push({ id: doc.id, ...doc.data() } as Car);
    });

    return cars;
  } catch (error) {
    console.error('Error getting cars:', error);
    throw new Error('Erreur lors de la récupération des véhicules');
  }
}

export async function getCarById(id: string): Promise<Car | null> {
  return getDocument<Car>('cars', id);
}

export async function createCar(car: Omit<Car, 'id'>): Promise<string> {
  return createDocument('cars', car);
}

export async function updateCar(id: string, car: Partial<Car>): Promise<void> {
  return updateDocument('cars', id, car);
}

export async function deleteCar(id: string): Promise<void> {
  return deleteDocument('cars', id);
}

export async function getFeaturedCars(count = 6): Promise<Car[]> {
  try {
    const q = query(
      collection(db, 'cars'),
      where('featured', '==', true),
      orderBy('createdAt', 'desc'),
      limit(count)
    );
    const querySnapshot = await getDocs(q);

    const cars: Car[] = [];
    querySnapshot.forEach((doc) => {
      cars.push({ id: doc.id, ...doc.data() } as Car);
    });

    return cars;
  } catch (error) {
    console.error('Error getting featured cars:', error);
    return [];
  }
}

export async function getSimilarCars(
  carId: string,
  brand: string,
  count = 4
): Promise<Car[]> {
  try {
    const q = query(
      collection(db, 'cars'),
      where('brand', '==', brand),
      orderBy('createdAt', 'desc'),
      limit(count + 1)
    );
    const querySnapshot = await getDocs(q);

    const cars: Car[] = [];
    querySnapshot.forEach((doc) => {
      if (doc.id !== carId) {
        cars.push({ id: doc.id, ...doc.data() } as Car);
      }
    });

    return cars.slice(0, count);
  } catch (error) {
    console.error('Error getting similar cars:', error);
    return [];
  }
}

export async function searchCars(searchTerm: string): Promise<Car[]> {
  try {
    const q = query(
      collection(db, 'cars'),
      orderBy('brand'),
      limit(10)
    );
    const querySnapshot = await getDocs(q);

    const cars: Car[] = [];
    querySnapshot.forEach((doc) => {
      const car = { id: doc.id, ...doc.data() } as Car;
      const searchLower = searchTerm.toLowerCase();
      
      if (
        car.brand.toLowerCase().includes(searchLower) ||
        car.model.toLowerCase().includes(searchLower) ||
        `${car.brand} ${car.model}`.toLowerCase().includes(searchLower)
      ) {
        cars.push(car);
      }
    });

    return cars;
  } catch (error) {
    console.error('Error searching cars:', error);
    return [];
  }
}