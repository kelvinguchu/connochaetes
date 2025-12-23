"use client";

import * as motion from "motion/react-client";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "James Ochieng",
    location: "Nairobi, Kenya",
    initials: "JO",
    rating: 5,
    text: "The Masai Mara safari exceeded all our expectations! Our guide was incredibly knowledgeable, and we saw the Big Five within the first two days. An unforgettable experience!",
    tour: "5 Days Masai Mara & Lake Nakuru Safari",
  },
  {
    id: 2,
    name: "Amina Wanjiku",
    location: "Mombasa, Kenya",
    initials: "AW",
    rating: 5,
    text: "Climbing Mount Kenya with Connochaetes was the adventure of a lifetime. The team's preparation, safety measures, and encouragement helped me reach the summit!",
    tour: "4 Days Mt. Kenya - Sirimon Route",
  },
  {
    id: 3,
    name: "David Mutua",
    location: "Nakuru, Kenya",
    initials: "DM",
    rating: 5,
    text: "Our honeymoon safari was absolutely magical. From the romantic bush dinners to the incredible wildlife sightings, every moment was perfectly planned.",
    tour: "7 Days Kenya Romantic Honeymoon Safari",
  },
];

export function Testimonials() {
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
              Testimonials
            </span>
            <div className='h-px w-8 bg-safari-gold' />
          </div>
          <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900'>
            What Our <span className='text-safari-green'>Travelers Say</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className='bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow'>
              {/* Rating */}
              <div className='flex gap-1 mb-4'>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={`star-${testimonial.id}-${i}`}
                    className='w-5 h-5 fill-yellow-400 text-yellow-400'
                  />
                ))}
              </div>

              {/* Text */}
              <p className='text-gray-600 mb-6 leading-relaxed'>
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Tour Badge */}
              <p className='text-sm text-safari-green font-medium mb-4'>
                {testimonial.tour}
              </p>

              {/* Author */}
              <div className='flex items-center gap-4 pt-4 border-t border-gray-100'>
                <Avatar className='w-12 h-12 bg-safari-green/10'>
                  <AvatarFallback className='bg-safari-green/10 text-safari-green font-semibold'>
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className='font-semibold text-gray-900'>
                    {testimonial.name}
                  </p>
                  <p className='text-sm text-gray-500'>
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
