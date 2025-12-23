"use client";

import * as motion from "motion/react-client";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export function BookingHero() {
  return (
    <section className='relative pt-20 pb-28 sm:pb-32 md:pb-40 overflow-hidden'>
      {/* Background Image */}
      <div className='absolute inset-0'>
        <Image
          src='/images/savannah.jpg'
          alt=''
          fill
          className='object-cover'
          priority
        />
        <div className='absolute inset-0 bg-black/60' />
        <div className='absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/60' />
      </div>

      <div className='container mx-auto px-4 lg:px-8 relative z-10 pt-12 sm:pt-16 md:pt-24'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='max-w-3xl'>
          <Badge className='bg-safari-gold text-white mb-4'>
            Start Your Adventure
          </Badge>
          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight'>
            Book Your <span className='text-safari-gold'>Dream Safari</span>
          </h1>
          <p className='text-base sm:text-lg md:text-xl text-white/80 max-w-2xl'>
            Tell us about your dream safari and we&apos;ll make it happen.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
