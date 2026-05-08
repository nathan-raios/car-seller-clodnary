'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Car, Users, Award, TrendingUp } from 'lucide-react';

const stats = [
  {
    id: 1,
    icon: Car,
    value: 500,
    suffix: '+',
    label: 'Véhicules vendus',
    color: 'text-primary-400',
  },
  {
    id: 2,
    icon: Users,
    value: 1200,
    suffix: '+',
    label: 'Clients satisfaits',
    color: 'text-blue-400',
  },
  {
    id: 3,
    icon: Award,
    value: 15,
    suffix: ' ans',
    label: 'D\'expérience',
    color: 'text-green-400',
  },
  {
    id: 4,
    icon: TrendingUp,
    value: 98,
    suffix: '%',
    label: 'Taux de satisfaction',
    color: 'text-purple-400',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-5xl md:text-6xl font-display font-bold">
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="py-20 bg-gradient-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #c4a561 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-800 mb-4">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className={stat.color}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-gray-400 mt-2 text-lg">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}