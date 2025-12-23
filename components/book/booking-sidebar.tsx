"use client";

import * as motion from "motion/react-client";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Users,
  CheckCircle2,
} from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Your data is protected",
  },
  {
    icon: Clock,
    title: "24hr Response",
    description: "Quick turnaround time",
  },
  {
    icon: Users,
    title: "Expert Guides",
    description: "Certified professionals",
  },
  {
    icon: CheckCircle2,
    title: "Best Price",
    description: "No hidden costs",
  },
];

export function BookingSidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className='space-y-6'>
      {/* Contact Card */}
      <div className='bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-6 md:p-8'>
        <h3 className='text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6'>
          Contact Us Directly
        </h3>
        <div className='space-y-3 sm:space-y-5'>
          <a
            href='tel:+254700000000'
            className='flex items-center gap-3 sm:gap-4 group'>
            <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-safari-green/10 flex items-center justify-center group-hover:bg-safari-green transition-colors shrink-0'>
              <Phone className='w-4 h-4 sm:w-5 sm:h-5 text-safari-green group-hover:text-white transition-colors' />
            </div>
            <div>
              <p className='text-xs sm:text-sm text-gray-500'>Call us</p>
              <p className='font-semibold text-gray-900 text-sm sm:text-base'>
                +254 700 000 000
              </p>
            </div>
          </a>
          <a
            href='mailto:info@connochaetes.com'
            className='flex items-center gap-3 sm:gap-4 group'>
            <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-safari-green/10 flex items-center justify-center group-hover:bg-safari-green transition-colors shrink-0'>
              <Mail className='w-4 h-4 sm:w-5 sm:h-5 text-safari-green group-hover:text-white transition-colors' />
            </div>
            <div>
              <p className='text-xs sm:text-sm text-gray-500'>Email us</p>
              <p className='font-semibold text-gray-900 text-sm sm:text-base break-all'>
                info@connochaetes.com
              </p>
            </div>
          </a>
          <div className='flex items-start gap-3 sm:gap-4'>
            <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-safari-green/10 flex items-center justify-center shrink-0'>
              <MapPin className='w-4 h-4 sm:w-5 sm:h-5 text-safari-green' />
            </div>
            <div>
              <p className='text-xs sm:text-sm text-gray-500'>Visit us</p>
              <p className='font-semibold text-gray-900 text-sm sm:text-base'>
                Kimathi Street, Nairobi
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Features */}
      <div className='bg-gray-900 rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-6 md:p-8'>
        <h3 className='text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6'>
          Why Book With Us?
        </h3>
        <div className='space-y-3 sm:space-y-4'>
          {trustFeatures.map((feature) => (
            <div
              key={feature.title}
              className='flex items-center gap-3 sm:gap-4'>
              <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-safari-gold/20 flex items-center justify-center shrink-0'>
                <feature.icon className='w-4 h-4 sm:w-5 sm:h-5 text-safari-gold' />
              </div>
              <div>
                <p className='font-semibold text-white text-xs sm:text-sm'>
                  {feature.title}
                </p>
                <p className='text-[10px] sm:text-xs text-white/60'>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Note */}
      <div className='bg-safari-gold/10 border border-safari-gold/20 rounded-xl sm:rounded-2xl p-4 sm:p-5'>
        <p className='text-xs sm:text-sm text-gray-700'>
          <span className='font-semibold'>💡 Pro tip:</span> More details =
          better customization!
        </p>
      </div>
    </motion.div>
  );
}
