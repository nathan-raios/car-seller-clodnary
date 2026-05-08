'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, Heart, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/lib/firebase/auth';
import SearchBar from '@/components/cars/SearchBar';
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem } from '@/components/ui/Dropdown';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Véhicules neufs', href: '/neuves' },
  { name: 'Occasions', href: '/occasions' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, userData, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('Déconnexion réussie');
    } catch (error) {
      toast.error('Erreur lors de la déconnexion');
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'glass-dark shadow-dark-lg' : 'bg-transparent'
      )}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-gold opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
              <h1 className="text-2xl font-display font-bold gradient-text relative z-10">
                AutoPrestige
              </h1>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors relative group',
                  pathname === item.href
                    ? 'text-primary-400'
                    : 'text-gray-300 hover:text-white'
                )}
              >
                {item.name}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 h-0.5 bg-gradient-gold transition-all duration-300',
                    pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:block flex-1 max-w-md mx-8">
            <SearchBar />
          </div>

          {/* User Menu - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <>
                {isAdmin && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                <Dropdown>
                  <DropdownTrigger>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      {userData?.photoURL ? (
                        <img
                          src={userData.photoURL}
                          alt={userData.displayName}
                          className="h-10 w-10 rounded-full border-2 border-primary-400"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gradient-gold flex items-center justify-center">
                          <User className="h-5 w-5 text-white" />
                        </div>
                      )}
                      <span className="text-sm font-medium text-white">
                        {userData?.displayName || 'Mon compte'}
                      </span>
                    </motion.div>
                  </DropdownTrigger>
                  <DropdownContent>
                    <DropdownItem onClick={() => window.location.href = '/profil'}>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Mon profil</span>
                      </div>
                    </DropdownItem>
                    <DropdownItem onClick={() => window.location.href = '/profil/favoris'}>
                      <div className="flex items-center space-x-2">
                        <Heart className="h-4 w-4" />
                        <span>Mes favoris</span>
                      </div>
                    </DropdownItem>
                    {isAdmin && (
                      <DropdownItem onClick={() => window.location.href = '/admin'}>
                        <div className="flex items-center space-x-2">
                          <Settings className="h-4 w-4" />
                          <span>Administration</span>
                        </div>
                      </DropdownItem>
                    )}
                    <div className="border-t border-dark-800 my-1" />
                    <DropdownItem onClick={handleSignOut}>
                      <div className="flex items-center space-x-2 text-error">
                        <LogOut className="h-4 w-4" />
                        <span>Déconnexion</span>
                      </div>
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Connexion
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">
                    Inscription
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden pb-4">
          <SearchBar />
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark border-t border-dark-800"
          >
            <div className="container-custom py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block px-4 py-3 rounded-md text-base font-medium transition-colors',
                    pathname === item.href
                      ? 'bg-primary-400/20 text-primary-400'
                      : 'text-gray-300 hover:bg-dark-800 hover:text-white'
                  )}
                >
                  {item.name}
                </Link>
              ))}

              <div className="border-t border-dark-800 my-4" />

              {user ? (
                <>
                  <Link
                    href="/profil"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-dark-800 hover:text-white"
                  >
                    <div className="flex items-center space-x-2">
                      <User className="h-5 w-5" />
                      <span>Mon profil</span>
                    </div>
                  </Link>
                  <Link
                    href="/profil/favoris"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-dark-800 hover:text-white"
                  >
                    <div className="flex items-center space-x-2">
                      <Heart className="h-5 w-5" />
                      <span>Mes favoris</span>
                    </div>
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-dark-800 hover:text-white"
                    >
                      <div className="flex items-center space-x-2">
                        <Settings className="h-5 w-5" />
                        <span>Administration</span>
                      </div>
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 rounded-md text-base font-medium text-error hover:bg-dark-800"
                  >
                    <div className="flex items-center space-x-2">
                      <LogOut className="h-5 w-5" />
                      <span>Déconnexion</span>
                    </div>
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block"
                  >
                    <Button variant="ghost" fullWidth>
                      Connexion
                    </Button>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block"
                  >
                    <Button fullWidth>
                      Inscription
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}