import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getCarById, getSimilarCars } from '@/lib/firebase/firestore';
import CarDetail from '@/components/cars/CarDetail';
import SimilarCars from '@/components/cars/SimilarCars';
import { formatPrice } from '@/lib/utils';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const car = await getCarById(params.id);

  if (!car) {
    return {
      title: 'Véhicule non trouvé',
    };
  }

  return {
    title: `${car.brand} ${car.model} ${car.year} - ${formatPrice(car.price)} | AutoPrestige`,
    description: car.description.substring(0, 160),
    openGraph: {
      title: `${car.brand} ${car.model} ${car.year}`,
      description: car.description.substring(0, 160),
      images: [car.images[0]],
    },
  };
}

// Generate static params for top 10 cars
export async function generateStaticParams() {
  // In production, you would fetch the most popular car IDs
  return [];
}

export default async function CarDetailPage({ params }: Props) {
  const car = await getCarById(params.id);

  if (!car) {
    notFound();
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom">
        <CarDetail car={car} />
        <div className="mt-16">
          <SimilarCars carId={car.id} brand={car.brand} />
        </div>
      </div>
    </div>
  );
}