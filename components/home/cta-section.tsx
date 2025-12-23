"use client";

import * as motion from "motion/react-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section id="contact" className='relative py-6 md:py-8 overflow-hidden'>
      {/* Background */}
      <div className='absolute inset-0'>
        <div
          className='absolute inset-0 bg-cover bg-center bg-fixed'
          style={{
            backgroundImage: `url('/images/savannah.jpg')`,
          }}
        />
        <div className='absolute inset-0 bg-black/50' />
        <div className='absolute inset-0 bg-linear-to-r from-safari-green/95 via-safari-green/85 to-safari-green/70' />
      </div>

      <div className='container mx-auto px-4 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6'>
              Start Planning Your Dream Safari Today
            </h2>
            <p className='text-base md:text-lg text-white/80 mb-8'>
              Our travel experts are ready to help you create the perfect
              African adventure. Get in touch and let&apos;s make it happen!
            </p>

            {/* Contact Info */}
            <div className='flex flex-col sm:flex-row gap-6 mb-8'>
              <div className='flex items-center gap-3'>
                <div className='w-12 h-12 rounded-full bg-white/10 flex items-center justify-center'>
                  <Phone className='w-5 h-5 text-white' />
                </div>
                <div>
                  <p className='text-white/60 text-sm'>Call us</p>
                  <p className='text-white font-semibold'>+254 700 000 000</p>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <div className='w-12 h-12 rounded-full bg-white/10 flex items-center justify-center'>
                  <Mail className='w-5 h-5 text-white' />
                </div>
                <div>
                  <p className='text-white/60 text-sm'>Email us</p>
                  <p className='text-white font-semibold'>
                    info@connochaetes.com
                  </p>
                </div>
              </div>
            </div>

            <div className='flex flex-col sm:flex-row gap-4'>
              <Button
                asChild
                size='lg'
                className='bg-white text-safari-green hover:bg-white/90 rounded-full px-8'>
                <Link href='/book'>
                  Book a Safari
                  <ArrowRight className='w-5 h-5 ml-2' />
                </Link>
              </Button>
              <Button
                asChild
                size='lg'
                variant='outline'
                className='border-white text-white hover:bg-white/10 rounded-full px-8 bg-transparent'>
                <Link href='/contact'>Contact Us</Link>
              </Button>
            </div>
          </motion.div>

          {/* Quick Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='bg-white rounded-2xl p-6 md:p-8 shadow-2xl'>
            <h3 className='text-2xl font-bold text-gray-900 mb-2'>
              Quick Inquiry
            </h3>
            <p className='text-gray-600 mb-6'>
              Fill in the form and we&apos;ll get back to you within 24 hours.
            </p>

            <form className='space-y-4'>
              <div className='grid grid-cols-2 gap-4'>
                <Input
                  placeholder='First Name'
                  className='rounded-xl border-gray-200'
                />
                <Input
                  placeholder='Last Name'
                  className='rounded-xl border-gray-200'
                />
              </div>
              <Input
                type='email'
                placeholder='Email Address'
                className='rounded-xl border-gray-200'
              />
              <Input
                placeholder='Preferred Safari'
                className='rounded-xl border-gray-200'
              />
              <Input
                type='date'
                placeholder='Travel Date'
                className='rounded-xl border-gray-200'
              />
              <Button
                type='submit'
                className='w-full bg-safari-green hover:bg-safari-green/90 text-white rounded-xl py-6'>
                Send Inquiry
                <ArrowRight className='w-5 h-5 ml-2' />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
