"use client";

import * as motion from "motion/react-client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const adventures = [
  {
    title: "Flying Safaris",
    description:
      "Skip the long drives and fly directly to your safari destination in style and comfort.",
    image: "/images/safari-car.jpg",
    count: "6 Tours",
    href: "/safaris/kenya-lodge",
  },
  {
    title: "Honeymoon Tours",
    description:
      "Celebrate your love with a romantic safari adventure through Africa's most beautiful landscapes.",
    image: "/images/elephants-2.jpg",
    count: "3 Tours",
    href: "/safaris/kenya-lodge",
  },
  {
    title: "Mt. Kenya Climbing",
    description:
      "Challenge yourself on Africa's second-highest peak with our experienced mountain guides.",
    image: "/images/mt.kenya.jpg",
    count: "4 Routes",
    href: "/safaris/mt-climbing",
  },
  {
    title: "Mt. Kilimanjaro",
    description:
      "Conquer the roof of Africa with our carefully planned climbing expeditions.",
    image: "/images/kilimanjaro.jpg",
    count: "4 Routes",
    href: "/safaris/mt-climbing",
  },
];

export function Adventures() {
  return (
    <section className='py-6 md:py-8 bg-white'>
      <div className='container mx-auto px-4 lg:px-8'>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-12'>
          <div className='flex items-center justify-center gap-3 mb-4'>
            <div className='h-px w-8 bg-safari-gold' />
            <span className='text-safari-gold font-medium text-sm tracking-wider uppercase'>
              Explore More
            </span>
            <div className='h-px w-8 bg-safari-gold' />
          </div>
          <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900'>
            Unique <span className='text-safari-green'>Adventures</span>
          </h2>
        </motion.div>

        {/* Adventures Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {adventures.map((adventure, index) => (
            <motion.div
              key={adventure.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>
              <Link href={adventure.href} className='group block'>
                <div className='relative h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg'>
                  <Image
                    src={adventure.image}
                    alt={adventure.title}
                    fill
                    className='object-cover transition-transform duration-700 group-hover:scale-105'
                  />
                  <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent' />

                  {/* Content */}
                  <div className='absolute inset-0 p-6 lg:p-8 flex flex-col justify-end'>
                    <span className='text-white/70 text-sm font-medium mb-2'>
                      {adventure.count}
                    </span>

                    <h3 className='text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-safari-gold transition-colors'>
                      {adventure.title}
                    </h3>

                    <p className='text-white/80 text-sm md:text-base max-w-md mb-4 line-clamp-2'>
                      {adventure.description}
                    </p>

                    <div className='flex items-center gap-2 text-white group-hover:text-safari-gold transition-colors'>
                      <span className='font-medium'>Explore</span>
                      <ArrowRight className='w-5 h-5 transition-transform group-hover:translate-x-2' />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
