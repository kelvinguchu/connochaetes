"use client";

import * as motion from "motion/react-client";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";

const categories = [
  {
    title: "Kenya Lodge Safaris",
    description:
      "Luxurious accommodations in the heart of Kenya's most iconic wildlife destinations.",
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070",
    count: "13 Tours",
    href: "/safaris/kenya-lodge",
  },
  {
    title: "Camping Safaris",
    description:
      "Immerse yourself in nature with our authentic camping experiences.",
    image:
      "https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=2070",
    count: "11 Tours",
    href: "/safaris/camping",
  },
  {
    title: "Day Safaris",
    description:
      "Perfect day trips from Nairobi to experience Kenya's diverse attractions.",
    image:
      "https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=2070",
    count: "8 Tours",
    href: "/safaris/day-trips",
  },
  {
    title: "Tanzania Safaris",
    description:
      "Explore the Serengeti, Ngorongoro Crater, and more incredible destinations.",
    image:
      "https://images.unsplash.com/photo-1515205244153-fce4e5d8bc49?q=80&w=2076",
    count: "14 Tours",
    href: "/safaris/tanzania",
  },
];

export function Categories() {
  return (
    <section id="categories" className='py-6 md:py-8 bg-white'>
      <div className='container mx-auto px-4 lg:px-8'>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-8 md:mb-12'>
          <div className='flex items-center justify-center gap-3 mb-4'>
            <div className='h-px w-8 bg-safari-gold' />
            <span className='text-safari-gold font-medium text-sm tracking-wider uppercase'>
              Safari Types
            </span>
            <div className='h-px w-8 bg-safari-gold' />
          </div>
          <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900'>
            Choose Your <span className='text-safari-green'>Adventure</span>
          </h2>
        </motion.div>

        {/* Category Grid */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6'>
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>
              <Link href={category.href} className='group block'>
                <div className='relative h-64 md:h-80 lg:h-100 rounded-2xl md:rounded-3xl overflow-hidden'>
                  <div
                    className='absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110'
                    style={{ backgroundImage: `url('${category.image}')` }}
                  />
                  <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent' />

                  {/* Content */}
                  <div className='absolute bottom-0 left-0 right-0 p-3 md:p-4 lg:p-6'>
                    <span className='inline-block bg-safari-gold/90 text-white text-[10px] md:text-xs font-semibold px-2 md:px-3 py-0.5 md:py-1 rounded-full mb-2 md:mb-3'>
                      {category.count}
                    </span>
                    <h3 className='text-sm md:text-lg lg:text-xl font-bold text-white mb-1 md:mb-2 group-hover:text-safari-gold transition-colors'>
                      {category.title}
                    </h3>
                    <p className='hidden md:block text-white/70 text-sm line-clamp-2'>
                      {category.description}
                    </p>

                    {/* Arrow */}
                    <div className='mt-2 md:mt-4 flex items-center gap-1 md:gap-2 text-white group-hover:text-safari-gold transition-colors'>
                      <span className='text-xs md:text-sm font-medium'>
                        Explore
                      </span>
                      <HiArrowRight className='w-3 h-3 md:w-4 md:h-4 transition-transform group-hover:translate-x-1' />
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
