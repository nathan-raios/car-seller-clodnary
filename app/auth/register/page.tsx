'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus } from 'lucide-react';
import { signUp, signInWithGoogle } from '@/lib/firebase/auth';
import { registerSchema } from '@/lib/validators';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';
import { z } from 'zod';

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await signUp(data.email, data.password, data.displayName);
      toast.success('Compte créé avec succès !');
      router.push('/');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      await signInWithGoogle();
      toast.success('Compte créé avec succès !');
      router.push('/');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            Créer un compte
          </h1>
          <p className="text-gray-400">Rejoignez AutoPrestige dès aujourd'hui</p>
        </div>

        <div className="glass-dark rounded-lg p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Nom complet"
              placeholder="Jean Dupont"
              error={errors.displayName?.message}
              icon={<User className="h-4 w-4" />}
              {...register('displayName')}
            />

            <Input
              type="email"
              label="Email"
              placeholder="jean.dupont@email.com"
              error={errors.email?.message}
              icon={<Mail className="h-4 w-4" />}
              {...register('email')}
            />

            <Input
              type="password"
              label="Mot de passe"
              placeholder="••••••••"
              error={errors.password?.message}
              icon={<Lock className="h-4 w-4" />}
              {...register('password')}
            />

            <Input
              type="password"
              label="Confirmer le mot de passe"
              placeholder="••••••••"
              error={errors.confirmPassword?.message}
              icon={<Lock className="h-4 w-4" />}
              {...register('confirmPassword')}
            />

            <div className="text-sm">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="h-4 w-4 mt-0.5 rounded border-dark-700 bg-dark-800 text-primary-400 focus:ring-2 focus:ring-primary-400"
                />
                <span className="text-gray-400">
                  J'accepte les{' '}
                  <Link href="/cgv" className="text-primary-400 hover:underline">
                    conditions générales
                  </Link>{' '}
                  et la{' '}
                  <Link href="/privacy" className="text-primary-400 hover:underline">
                    politique de confidentialité
                  </Link>
                </span>
              </label>
            </div>

            <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
              <UserPlus className="h-5 w-5 mr-2" />
              Créer mon compte
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-dark-900 text-gray-400">Ou s'inscrire avec</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            fullWidth
            size="lg"
            onClick={handleGoogleSignUp}
          >
            <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </Button>

          <p className="text-center text-sm text-gray-400 mt-6">
            Déjà un compte ?{' '}
            <Link
              href="/login"
              className="text-primary-400 hover:text-primary-500 transition-colors font-semibold"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}