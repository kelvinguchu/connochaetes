"use client";

import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import * as motion from "motion/react-client";

const footerLinks = {
  safaris: [
    { name: "Kenya Lodge Safaris", href: "/safaris/kenya-lodge" },
    { name: "Camping Safaris", href: "/safaris/camping" },
    { name: "Tanzania Safaris", href: "/safaris/tanzania" },
    { name: "Mt. Climbing", href: "/safaris/mt-climbing" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "FAQs", href: "/faq" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaXTwitter, href: "#", label: "Twitter" },
  { icon: FaYoutube, href: "#", label: "Youtube" },
];

export function Footer() {
  return (
    <footer className='bg-gray-900 text-white'>
      {/* Newsletter Section */}
      <div className='bg-safari-green'>
        <div className='container mx-auto px-4 lg:px-8 py-8 md:py-12'>
          <div className='flex flex-col lg:flex-row items-center justify-between gap-6'>
            <div className='text-center lg:text-left'>
              <h3 className='text-xl md:text-2xl font-bold text-white mb-2'>
                Subscribe to Our Newsletter
              </h3>
              <p className='text-sm md:text-base text-white/80'>
                Get exclusive deals and travel inspiration delivered to your
                inbox.
              </p>
            </div>
            <div className='flex flex-col sm:flex-row w-full lg:w-auto gap-2'>
              <Input
                type='email'
                placeholder='Enter your email'
                className='bg-white/10 border-white/20 text-white placeholder:text-white/60 rounded-full px-6 min-w-0 sm:min-w-70'
              />
              <Button className='bg-white text-safari-green hover:bg-white/90 rounded-full px-6 whitespace-nowrap'>
                <Send className='w-4 h-4 mr-2' />
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className='container mx-auto px-4 lg:px-8 py-10 md:py-16'>
        <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12'>
          {/* Brand Column */}
          <div className='col-span-2 md:col-span-2 lg:col-span-1 text-center lg:text-left'>
            <Link href='/' className='inline-block mb-4 md:mb-6'>
              <Image
                src='/logo.png'
                alt='Connochaetes Safaris'
                width={120}
                height={48}
                className='h-18 w-auto object-contain'
              />
            </Link>
            <p className='text-gray-400 mb-4 md:mb-6 text-xs md:text-sm'>
              Experience the magic of African wildlife with our expertly crafted
              safaris across Kenya and Tanzania.
            </p>
            <div className='flex gap-3 justify-center lg:justify-start'>
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className='w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-safari-green transition-colors'>
                  <social.icon className='w-4 h-4' />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Safari Links */}
          <div>
            <h4 className='text-base md:text-lg font-semibold mb-3 md:mb-4 text-safari-gold'>
              Safaris
            </h4>
            <ul className='space-y-2 md:space-y-3'>
              {footerLinks.safaris.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-gray-400 hover:text-white transition-colors text-xs md:text-sm'>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className='text-base md:text-lg font-semibold mb-3 md:mb-4 text-safari-gold'>
              Company
            </h4>
            <ul className='space-y-2 md:space-y-3'>
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-gray-400 hover:text-white transition-colors text-xs md:text-sm'>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className='col-span-2 md:col-span-2 lg:col-span-1'>
            <h4 className='text-base md:text-lg font-semibold mb-3 md:mb-4 text-safari-gold'>
              Contact
            </h4>
            <ul className='space-y-2 md:space-y-3 flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-6 lg:gap-0'>
              <li className='flex items-start gap-2 md:gap-3'>
                <MapPin className='w-4 h-4 text-safari-green mt-0.5 shrink-0' />
                <span className='text-gray-400 text-xs md:text-sm'>
                  Kimathi Street, Nairobi
                </span>
              </li>
              <li className='flex items-center gap-2 md:gap-3'>
                <Phone className='w-4 h-4 text-safari-green shrink-0' />
                <span className='text-gray-400 text-xs md:text-sm'>
                  +254 700 000 000
                </span>
              </li>
              <li className='flex items-center gap-2 md:gap-3'>
                <Mail className='w-4 h-4 text-safari-green shrink-0' />
                <span className='text-gray-400 text-xs md:text-sm'>
                  info@connochaetes.com
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Separator className='bg-white/10' />

      {/* Bottom Bar */}
      <div className='container mx-auto px-4 lg:px-8 py-4 md:py-6'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4'>
          <p className='text-gray-400 text-xs md:text-sm text-center md:text-left'>
            © {new Date().getFullYear()} Connochaetes Safaris. All rights
            reserved.
          </p>
          <div className='flex gap-4 md:gap-6 text-xs md:text-sm'>
            <Link
              href='#privacy'
              className='text-gray-400 hover:text-white transition-colors'>
              Privacy Policy
            </Link>
            <Link
              href='#terms'
              className='text-gray-400 hover:text-white transition-colors'>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
