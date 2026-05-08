'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import { CONTACT_INFO } from '@/lib/constants';

export default function ContactPage() {
  const searchParams = useSearchParams();
  const carId = searchParams.get('car');
  const carName = searchParams.get('carName');

  const contactMethods = [
    {
      icon: MapPin,
      title: 'Adresse',
      content: CONTACT_INFO.address,
      link: `https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`,
    },
    {
      icon: Phone,
      title: 'Téléphone',
      content: CONTACT_INFO.phone,
      link: `tel:${CONTACT_INFO.phone}`,
    },
    {
      icon: Mail,
      title: 'Email',
      content: CONTACT_INFO.email,
      link: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: Clock,
      title: 'Horaires',
      content: (
        <>
          <p>Lun-Ven: {CONTACT_INFO.hours.weekday}</p>
          <p>Sam: {CONTACT_INFO.hours.saturday}</p>
          <p>Dim: {CONTACT_INFO.hours.sunday}</p>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Contactez-nous
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Notre équipe est à votre disposition pour répondre à toutes vos
            questions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-dark rounded-lg p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary-400/10">
                      <Icon className="h-6 w-6 text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-2">
                        {method.title}
                      </h3>
                      {method.link ? (
                        <a
                          href={method.link}
                          target={method.title === 'Adresse' ? '_blank' : undefined}
                          rel={method.title === 'Adresse' ? 'noopener noreferrer' : undefined}
                          className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                        >
                          {method.content}
                        </a>
                      ) : (
                        <div className="text-gray-400 text-sm">{method.content}</div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-dark rounded-lg overflow-hidden h-64"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2119094967654!2d2.3059712!3d48.8698678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fec70fb1d8d%3A0x40b82c3688c9460!2sAv.%20des%20Champs-%C3%89lys%C3%A9es%2C%2075008%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-dark rounded-lg p-6 md:p-8">
              <h2 className="text-2xl font-display font-bold text-white mb-6">
                Envoyez-nous un message
              </h2>
              <ContactForm carId={carId || undefined} carName={carName || undefined} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}