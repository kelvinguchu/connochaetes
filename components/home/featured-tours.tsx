"use client";

import * as motion from "motion/react-client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, ArrowRight } from "lucide-react";

export interface Tour {
  id: string;
  title: string;
  duration: string;
  location: string;
  groupSize: string;
  rating: number;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}

interface TourCardProps {
  readonly tour: Tour;
  readonly index?: number;
}

export function TourCard({ tour, index = 0 }: TourCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className='group h-full'>
      <div className='flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 pb-2'>
        {/* Image Section */}
        <div className='relative  h-52 overflow-hidden'>
          <Image
            src={tour.image}
            alt=''
            fill
            className='object-cover transition-transform duration-700 group-hover:scale-110'
          />
          <div className='absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60' />

          {/* Badges on Image */}
          <div className='absolute top-3 left-3 right-3 flex items-start justify-between'>
            <Badge className='bg-safari-gold text-white font-medium px-2.5 py-1 text-xs shadow-md'>
              {tour.category}
            </Badge>
            <div className='flex gap-1.5'>
              <Badge
                variant='secondary'
                className='bg-white/90 backdrop-blur-sm text-gray-700 font-medium px-2 py-1 text-xs shadow-sm'>
                <Users className='w-3 h-3 mr-1' />
                {tour.groupSize}
              </Badge>
            </div>
          </div>

          {/* Location Badge - Bottom */}
          <div className='absolute bottom-3 left-3'>
            <Badge
              variant='secondary'
              className='bg-white/90 backdrop-blur-sm text-gray-700 font-medium px-2.5 py-1 text-xs shadow-sm'>
              <MapPin className='w-3 h-3 mr-1' />
              {tour.location}
            </Badge>
          </div>
        </div>

        {/* Content Section */}
        <div className='flex flex-col grow p-3'>
          <h3 className='text-lg font-bold text-gray-900 leading-snug group-hover:text-safari-green transition-colors line-clamp-2 mb-2'>
            {tour.title}
          </h3>

          <div className='grow' />

          {/* Price & CTA */}
          <div className='flex items-center justify-between pt-2 border-t border-gray-100'>
            <div className='flex items-baseline gap-1'>
              <span className='text-xs text-gray-500'>From</span>
              <span className='text-xl font-bold text-safari-green'>
                ${tour.price}
              </span>
              <span className='text-xs text-gray-400'>/pp</span>
            </div>
            <Button
              asChild
              size='sm'
              className='bg-safari-green hover:bg-safari-green/90 text-white rounded-full px-5 shadow-sm group-hover:shadow-md transition-all'>
              <Link
                href={`/book?tour=${tour.id}&name=${encodeURIComponent(
                  tour.title
                )}`}>
                Book Now
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Featured Tours Section
const featuredTours: Tour[] = [
  {
    id: "masai-mara-3-days",
    title: "3 Days Masai Mara Safaris | Private Camping & Lodge",
    duration: "3 Days",
    location: "Masai Mara, Kenya",
    groupSize: "2-6",
    rating: 4.9,
    price: 850,
    image: "/images/lions1.jpg",
    category: "Lodge Safari",
    featured: true,
  },
  {
    id: "serengeti-ngorongoro",
    title: "4 Days Serengeti & Ngorongoro Safari",
    duration: "4 Days",
    location: "Serengeti, Tanzania",
    groupSize: "2-8",
    rating: 4.8,
    price: 1200,
    image: "/images/wildebeest.jpg",
    category: "Tanzania Safari",
    featured: true,
  },
  {
    id: "amboseli-lodge",
    title: "3 Days Amboseli National Park Lodge Safari",
    duration: "3 Days",
    location: "Amboseli, Kenya",
    groupSize: "2-6",
    rating: 4.7,
    price: 720,
    image: "/images/elephants.jpg",
    category: "Lodge Safari",
  },
  {
    id: "flying-masai-mara",
    title: "3 Days, 2 Nights Masai Mara Flying Safari",
    duration: "3 Days",
    location: "Masai Mara, Kenya",
    groupSize: "2-4",
    rating: 5,
    price: 1800,
    image: "/images/flying.jpg",
    category: "Flying Safari",
    featured: true,
  },
  {
    id: "kilimanjaro-machame",
    title: "8 Days Mt. Kilimanjaro Trekking: Machame Route",
    duration: "8 Days",
    location: "Mt. Kilimanjaro, TZ",
    groupSize: "4-12",
    rating: 4.9,
    price: 2100,
    image: "/images/kilimanjaro.jpg",
    category: "Mt. Climbing",
  },
  {
    id: "kenya-honeymoon",
    title: "7 Days Kenya Romantic Honeymoon Safari",
    duration: "7 Days",
    location: "Kenya & Coast",
    groupSize: "2",
    rating: 5,
    price: 2500,
    image: "/images/hotel1.jpg",
    category: "Honeymoon",
    featured: true,
  },
];

export function FeaturedTours() {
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
              Top Picks
            </span>
            <div className='h-px w-8 bg-safari-gold' />
          </div>
          <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900'>
            Featured <span className='text-safari-green'>Safari Packages</span>
          </h2>
        </motion.div>

        {/* Tours Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {featuredTours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} index={index} />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className='mt-12 text-center md:hidden'>
          <Button
            asChild
            variant='outline'
            className='w-full border-safari-green text-safari-green hover:bg-safari-green hover:text-white'>
            <Link href='#categories'>
              View all tours
              <ArrowRight className='w-4 h-4 ml-2' />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
