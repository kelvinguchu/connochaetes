"use client";

import { Button } from "@/components/ui/button";
import { HiChevronRight } from "react-icons/hi";
import * as motion from "motion/react-client";
import Link from "next/link";

const safariImages = [
  "/images/zebras-hero.jpg",
  "/images/wildebeest.jpg",
  "/images/kilimanjaro.jpg",
  "/images/elephants.jpg",
  "/images/lion.jpg",
  "/images/giraffe.jpg",
  "/images/savannah.jpg",
  "/images/rhinos.jpg",
  "/images/lion-cubs.jpg",
  "/images/elephants-2.jpg",
  "/images/impala.jpg",
  "/images/safari-car.jpg",
  "/images/kilimanjaro2.jpg",
  "/images/zebras.jpg",
  "/images/camp.jpg",
  "/images/mt.kenya.jpg",
  "/images/savannah1.jpg",
  "/images/antelope.jpg",
];

// Duplicate for seamless loop
const marqueeImages = [...safariImages, ...safariImages];

export function Hero() {
  return (
    <section className='relative min-h-screen w-full overflow-hidden bg-gray-950 flex flex-col'>
      {/* Content - Top section on mobile, centered overlay on desktop */}
      <div className='relative z-10 pt-24 md:pt-0 md:absolute md:inset-0 flex flex-col justify-start md:justify-center items-center text-center'>
        <div className='container mx-auto px-4 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='max-w-4xl mx-auto px-4'>
            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className='text-safari-gold font-medium tracking-widest uppercase text-xs md:text-sm mb-4 md:mb-6'>
              Experience East Africa
            </motion.p>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight md:leading-none mb-4 md:mb-6'>
              <span className='font-light block'>Where the Wild</span>
              <span className='font-(--font-pacifico) text-safari-gold block text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2'>
                Meets Wonder
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className='text-base md:text-lg lg:text-xl text-white/70 mb-6 md:mb-10 max-w-md md:max-w-xl mx-auto px-2'>
              Discover the untamed beauty of Kenya and Tanzania with our
              expertly crafted safari experiences
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className='flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4'>
              <Button
                asChild
                size='lg'
                className='bg-safari-gold hover:bg-safari-gold/90 text-black font-semibold rounded-full px-8 md:px-10 h-12 md:h-14 text-sm md:text-base'>
                <Link href='/book'>
                  Plan Your Safari
                  <HiChevronRight className='w-5 h-5 ml-2' />
                </Link>
              </Button>
              <Button
                asChild
                size='lg'
                variant='outline'
                className='border-white/30 text-white hover:bg-white/10 rounded-full px-8 md:px-10 h-12 md:h-14 text-sm md:text-base bg-transparent hover:border-white hover:text-safari-gold'>
                <Link href='#categories'>Explore Tours</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 3D Perspective Container - Bottom on mobile, full background on desktop */}
      <div
        className='relative md:absolute flex-1 md:inset-0 mt-8 md:mt-0 overflow-hidden'
        style={{ perspective: "1200px", perspectiveOrigin: "50% 60%" }}>
        {/* Dark Overlay - Desktop only */}
        <div className='hidden md:block absolute inset-0 bg-linear-to-br from-gray-950/70 via-gray-950/40 to-transparent z-1' />
        <div className='hidden md:block absolute inset-0 bg-linear-to-t from-gray-950/90 via-transparent to-gray-950/30 z-1' />

        {/* Single Large Diagonal Marquee */}
        <div
          className='absolute w-[150vw] md:w-[250vw] lg:w-[200vw] h-[200vh] top-1/2 left-1/2 will-change-transform'
          style={{
            transform: "translate(-50%, -50%) rotateX(55deg) rotateZ(-35deg)",
            transformStyle: "preserve-3d",
          }}>
          {/* Single Large Marquee Row */}
          <div className='absolute top-1/2 left-0 -translate-y-1/2 w-full flex gap-4 md:gap-6 lg:gap-8'>
            <motion.div
              animate={{ x: [0, -((320 + 32) * safariImages.length)] }}
              transition={{
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              }}
              className='flex gap-4 md:gap-6 lg:gap-8 shrink-0 will-change-transform'>
              {marqueeImages.map((img, i) => (
                <div
                  key={`marquee-${img}-${i}`}
                  className='w-64 h-44 md:w-80 md:h-56 lg:w-96 lg:h-64 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shrink-0 border-2 border-white/10 backface-hidden'
                  style={{ transformStyle: "preserve-3d" }}>
                  <div
                    className='w-full h-full bg-cover bg-center scale-105 hover:scale-110 transition-transform duration-700 will-change-transform'
                    style={{ backgroundImage: `url('${img}')` }}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className='absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-gray-950 to-transparent z-10' />
    </section>
  );
}
