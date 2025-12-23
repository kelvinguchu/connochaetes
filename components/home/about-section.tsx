"use client";

import * as motion from "motion/react-client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Award, Users, Clock, Leaf } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Expert Guides",
    description: "Certified professionals",
  },
  {
    icon: Award,
    title: "Best Value",
    description: "No hidden costs",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Always available",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Sustainable tourism",
  },
];

export function AboutSection() {
  return (
    <section className='py-6 md:py-12 bg-white overflow-hidden'>
      <div className='container mx-auto px-4 lg:px-8'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center'>
          {/* Image Side - Hidden on mobile, shown on desktop */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='relative hidden lg:block'>
            {/* Main Image */}
            <div className='relative z-10 rounded-3xl overflow-hidden shadow-2xl'>
              <div className='aspect-4/5 relative'>
                <Image
                  src='/images/elephants.jpg'
                  alt='Elephants in the African savannah'
                  fill
                  className='object-cover'
                />
                {/* Gradient Overlay */}
                <div className='absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent' />
              </div>
            </div>

            {/* Floating Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className='absolute -bottom-8 -right-8 w-48 lg:w-56 h-64 lg:h-72 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-20'>
              <Image
                src='/images/lion.jpg'
                alt='Lion in the wild'
                fill
                className='object-cover'
              />
            </motion.div>

            {/* Decorative Elements */}
            <div className='absolute -top-8 -left-8 w-32 h-32 bg-safari-gold/20 rounded-full blur-3xl' />
            <div className='absolute -bottom-8 right-1/3 w-24 h-24 bg-safari-green/10 rounded-full blur-2xl' />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            {/* Section Label */}
            <div className='flex items-center gap-3 mb-4'>
              <div className='h-px w-8 bg-safari-gold' />
              <span className='text-safari-gold font-medium text-sm tracking-wider uppercase'>
                About Us
              </span>
            </div>

            <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight'>
              Your Trusted Safari Partner in{" "}
              <span className='text-safari-green'>East Africa</span>
            </h2>

            <p className='text-base md:text-lg text-gray-600 mb-5 leading-relaxed'>
              For over 15 years, Connochaetes has been crafting unforgettable
              safari experiences across Kenya and Tanzania. Our name, inspired
              by the wildebeest (Connochaetes), reflects our deep connection to
              the African wilderness and the great migration.
            </p>

            <p className='text-base md:text-lg text-gray-600 mb-8 leading-relaxed'>
              From luxury lodge safaris to authentic camping adventures, from
              romantic honeymoons to challenging mountain expeditions — we
              ensure every journey is safe, sustainable, and spectacular.
            </p>

            {/* Features Grid */}
            <div className='grid grid-cols-2 gap-3 sm:gap-4 mb-8'>
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className='flex items-center gap-3 p-3 sm:p-4 bg-gray-50 rounded-xl'>
                  <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-safari-green/10 flex items-center justify-center shrink-0'>
                    <feature.icon className='w-4 h-4 sm:w-5 sm:h-5 text-safari-green' />
                  </div>
                  <div>
                    <h4 className='font-semibold text-gray-900 text-xs sm:text-sm'>
                      {feature.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4'>
              <Button
                asChild
                size='lg'
                variant='outline'
                className='border-safari-green text-safari-green hover:bg-safari-green hover:text-white rounded-full px-8'>
                <Link href='#contact'>Contact Us</Link>
              </Button>
            </div>
          </motion.div>

          {/* Mobile Image Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='grid grid-cols-2 gap-3 lg:hidden'>
            <div className='relative aspect-3/4 rounded-2xl overflow-hidden shadow-lg'>
              <Image
                src='/images/elephants.jpg'
                alt='Elephants in the African savannah'
                fill
                className='object-cover'
              />
            </div>
            <div className='relative aspect-3/4 rounded-2xl overflow-hidden shadow-lg'>
              <Image
                src='/images/lion.jpg'
                alt='Lion in the wild'
                fill
                className='object-cover'
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
