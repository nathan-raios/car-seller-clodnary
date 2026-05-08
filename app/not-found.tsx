import Link from 'next/link';
import { Home } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-display font-bold gradient-text mb-4">
          404
        </h1>
        <h2 className="text-3xl font-display font-bold text-white mb-4">
          Page non trouvée
        </h2>
        <p className="text-gray-400 mb-8 max-w-md">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link href="/">
          <Button size="lg">
            <Home className="h-5 w-5 mr-2" />
            Retour à l'accueil
          </Button>
        </Link>
      </div>
    </div>
  );
}