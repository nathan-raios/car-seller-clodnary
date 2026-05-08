'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sophie Martin',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    comment: 'Service exceptionnel ! L\'équipe est très professionnelle et à l\'écoute. J\'ai trouvé la voiture de mes rêves en quelques jours.',
    date: '15 Mars 2024',
    car: 'Mercedes-Benz Classe E',
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    avatar: 'https://i.pravatar.cc/150?img=2',
    rating: 5,
    comment: 'Une expérience d\'achat fluide et transparente. Les conseillers sont compétents et de bon conseil. Je recommande vivement !',
    date: '8 Mars 2024',
    car: 'BMW Série 5',
  },
  {
    id: 3,
    name: 'Marie Leroy',
    avatar: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
    comment: 'Excellente prestation du début à la fin. Le véhicule était conforme à la description et la livraison rapide. Merci AutoPrestige !',
    date: '2 Mars 2024',
    car: 'Audi A6',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section className="py-20 bg-dark-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
              Témoignages
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2 mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Découvrez les avis de nos clients satisfaits
            </p>
          </motion.div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[400px] md:h-[350px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <div className="glass-dark rounded-2xl p-8 md:p-12 h-full flex flex-col justify-between relative overflow-hidden">
                  {/* Quote Icon */}
                  <Quote className="absolute top-8 right-8 h-16 w-16 text-primary-400/10" />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-primary-400 text-primary-400"
                        />
                      ))}
                    </div>

                    {/* Comment */}
                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 italic">
                      "{testimonials[currentIndex].comment}"
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary-400">
                      <Image
                        src={testimonials[currentIndex].avatar}
                        alt={testimonials[currentIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {testimonials[currentIndex].car}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {testimonials[currentIndex].date}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="h-12 w-12 rounded-full glass flex items-center justify-center text-white hover:bg-primary-400/20 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="h-12 w-12 rounded-full glass flex items-center justify-center text-white hover:bg-primary-400/20 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-primary-400'
                    : 'w-2 bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}