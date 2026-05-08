'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';

const footerLinks = {
  about: {
    title: 'À propos',
    links: [
      { name: 'Notre histoire', href: '/about' },
      { name: 'Nos valeurs', href: '/values' },
      { name: 'Notre équipe', href: '/team' },
      { name: 'Carrières', href: '/careers' },
    ],
  },
  services: {
    title: 'Services',
    links: [
      { name: 'Véhicules neufs', href: '/neuves' },
      { name: 'Véhicules occasion', href: '/occasions' },
      { name: 'Financement', href: '/financement' },
      { name: 'Garantie', href: '/garantie' },
    ],
  },
  legal: {
    title: 'Légal',
    links: [
      { name: 'Mentions légales', href: '/mentions-legales' },
      { name: 'Politique de confidentialité', href: '/privacy' },
      { name: 'CGV', href: '/cgv' },
      { name: 'Cookies', href: '/cookies' },
    ],
  },
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate newsletter subscription
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Inscription réussie à la newsletter !');
      setEmail('');
    } catch (error) {
      toast.error("Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-display font-bold gradient-text">
                AutoPrestige
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire de confiance pour l'achat de véhicules premium neufs et d'occasion.
            </p>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-gray-400 hover:text-primary-400 transition-colors">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">
                  123 Avenue des Champs-Élysées<br />
                  75008 Paris, France
                </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 hover:text-primary-400 transition-colors">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+33123456789" className="text-sm">
                  +33 1 23 45 67 89
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 hover:text-primary-400 transition-colors">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:contact@autoprestige.fr" className="text-sm">
                  contact@autoprestige.fr
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: About Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {footerLinks.about.title}
            </h3>
            <ul className="space-y-3">
              {footerLinks.about.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {footerLinks.services.title}
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Recevez nos dernières offres et actualités directement dans votre boîte mail.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-3">
              <Input
                type="email"
                placeholder="Votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                icon={<Mail className="h-4 w-4" />}
              />
              <Button
                type="submit"
                fullWidth
                isLoading={loading}
                size="sm"
              >
                <Send className="h-4 w-4 mr-2" />
                S'inscrire
              </Button>
            </form>
          </div>
        </div>

        {/* Social Links & Legal */}
        <div className="mt-12 pt-8 border-t border-dark-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="h-10 w-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:bg-dark-700 transition-all"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
              {footerLinks.legal.links.map((link, index) => (
                <React.Fragment key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                  {index < footerLinks.legal.links.length - 1 && (
                    <span className="text-dark-700">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} AutoPrestige. Tous droits réservés.
          </div>
        </div>
      </div>
    </footer>
  );
}