"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { HiMenu, HiChevronDown, HiX, HiArrowRight } from "react-icons/hi";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";

const navLinks = [
  {
    name: "Kenya Safaris",
    href: "/safaris/kenya-lodge",
    image: "/images/lion.jpg",
    subItems: [
      {
        name: "Lodge Safaris",
        href: "/safaris/kenya-lodge",
        image: "/images/camp.jpg",
        description: "Luxury lodges in the heart of the wild",
      },
      {
        name: "Camping Safaris",
        href: "/safaris/camping",
        image: "/images/savannah.jpg",
        description: "Authentic bush camping experience",
      },
    ],
  },
  {
    name: "Day Trips",
    href: "/safaris/day-trips",
    image: "/images/giraffe.jpg",
    subItems: [
      {
        name: "Nairobi National Park",
        href: "/safaris/day-trips",
        image: "/images/lion.jpg",
        description: "Half-day wildlife tour",
      },
      {
        name: "David Sheldrick & Giraffe Center",
        href: "/safaris/day-trips",
        image: "/images/elephants.jpg",
        description: "Elephant orphanage visit",
      },
      {
        name: "Hell's Gate & Lake Naivasha",
        href: "/safaris/day-trips",
        image: "/images/savannah.jpg",
        description: "Scenic day adventure",
      },
      {
        name: "Lake Nakuru Day Tour",
        href: "/safaris/day-trips",
        image: "/images/rhinos.jpg",
        description: "Flamingos & rhino sanctuary",
      },
    ],
  },
  {
    name: "Luxury Tours",
    href: "#luxury-tours",
    image: "/images/giraffe.jpg",
    subItems: [
      {
        name: "Flying Tours",
        href: "#flying-tours",
        image: "/images/kilimanjaro.jpg",
        description: "Scenic aerial safari adventures",
      },
      {
        name: "Honeymoon Tours",
        href: "#honeymoon-tours",
        image: "/images/elephants.jpg",
        description: "Romantic getaways in nature",
      },
    ],
  },
  {
    name: "Tanzania Safaris",
    href: "/safaris/tanzania",
    image: "/images/wildebeest.jpg",
    subItems: [
      {
        name: "Tanzania Safaris",
        href: "/safaris/tanzania",
        image: "/images/wildebeest.jpg",
        description: "The great migration awaits",
      },
      {
        name: "Kenya & Tanzania Combined",
        href: "#combined-safaris",
        image: "/images/zebras.jpg",
        description: "Best of both worlds",
      },
    ],
  },
  {
    name: "Mt. Climbing",
    href: "#climbing",
    image: "/images/mt.kenya.jpg",
    subItems: [
      {
        name: "Mt. Kenya",
        href: "#mt-kenya",
        image: "/images/mt.kenya.jpg",
        description: "Africa's second highest peak",
      },
      {
        name: "Mt. Kilimanjaro",
        href: "#mt-kilimanjaro",
        image: "/images/kilimanjaro2.jpg",
        description: "Conquer the roof of Africa",
      },
    ],
  },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeLink = navLinks.find((link) => link.name === activeMenu);

  const getNavLinkClasses = (isActive: boolean) => {
    if (isActive) return "text-safari-green bg-safari-green/10";
    if (isScrolled || activeMenu)
      return "text-gray-700 hover:text-safari-green hover:bg-safari-green/10";
    return "text-white/90 hover:text-white hover:bg-white/10";
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || activeMenu
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
      onMouseLeave={() => setActiveMenu(null)}>
      <div className='container mx-auto px-4 lg:px-8'>
        <nav className='flex items-center justify-between h-20'>
          {/* Logo */}
          <Link href='/'>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Image
                src='/logo.png'
                alt='Connochaetes Safaris'
                width={120}
                height={48}
                className='h-18 w-auto object-contain'
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className='hidden lg:flex items-center gap-1'>
            {mounted &&
              navLinks.map((link) =>
                link.subItems ? (
                  <button
                    key={link.name}
                    onMouseEnter={() => setActiveMenu(link.name)}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-full cursor-pointer ${getNavLinkClasses(
                      activeMenu === link.name
                    )}`}>
                    {link.name}
                    <HiChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeMenu === link.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setActiveMenu(null)}
                    className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${getNavLinkClasses(
                      false
                    )}`}>
                    {link.name}
                  </Link>
                )
              )}
          </div>

          {/* CTA Button */}
          <div className='hidden lg:flex items-center gap-4'>
            <Button
              asChild
              className='bg-safari-green hover:bg-safari-green/90 text-white rounded-full px-6 cursor-pointer'>
              <Link href='/book'>Book Now</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          {mounted && (
            <Sheet>
              <SheetTrigger asChild className='lg:hidden'>
                <button
                  className={`p-2 ${
                    isScrolled ? "text-gray-900" : "text-white"
                  }`}>
                  <HiMenu className='h-6 w-6' />
                </button>
              </SheetTrigger>
              <SheetContent
                side='right'
                className='w-[85%] max-w-sm p-0 border-l border-gray-200 bg-white [&>button]:hidden gap-0'>
                <SheetTitle className='sr-only'>Navigation Menu</SheetTitle>

                {/* Header with Logo and Close Button */}
                <div className='flex items-center justify-between px-6 h-20 border-b border-gray-100'>
                  <SheetClose asChild>
                    <Link href='/'>
                      <Image
                        src='/logo.png'
                        alt='Connochaetes Safaris'
                        width={140}
                        height={56}
                        className='h-10 w-auto object-contain'
                      />
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <button className='w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors'>
                      <HiX className='w-5 h-5 text-gray-600' />
                    </button>
                  </SheetClose>
                </div>

                {/* Navigation Links */}
                <div className='flex-1 overflow-y-auto'>
                  <nav className='flex flex-col'>
                    {navLinks.map((link) => (
                      <div key={link.name} className='border-b border-gray-100'>
                        <SheetClose asChild>
                          <Link
                            href={link.href}
                            className='flex items-center justify-between px-6 py-4 text-gray-800 font-medium hover:bg-safari-green/5 hover:text-safari-green transition-colors'>
                            <span>{link.name}</span>
                            {link.subItems && (
                              <HiChevronDown className='w-4 h-4 text-safari-gold' />
                            )}
                          </Link>
                        </SheetClose>
                        {link.subItems && (
                          <div className='bg-gray-50 pb-2'>
                            {link.subItems.map((subItem) => (
                              <SheetClose key={subItem.name} asChild>
                                <Link
                                  href={subItem.href}
                                  className='flex items-center gap-3 px-6 py-3 text-sm text-gray-600 hover:text-safari-green hover:bg-safari-green/5 transition-colors'>
                                  <div className='w-1.5 h-1.5 rounded-full bg-safari-gold' />
                                  {subItem.name}
                                </Link>
                              </SheetClose>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </nav>
                </div>

                {/* Footer CTA */}
                <div className='p-6 border-t border-gray-100 bg-gray-50'>
                  <SheetClose asChild>
                    <Button
                      asChild
                      className='w-full bg-safari-green hover:bg-safari-green/90 text-white font-semibold rounded-full h-12'>
                      <Link href='/book'>Book Your Safari</Link>
                    </Button>
                  </SheetClose>
                  <p className='text-center text-gray-400 text-xs mt-4'>
                    Experience the wild with us
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </nav>

        {/* Mega Menu Panel - Edge to Edge */}
        <AnimatePresence>
          {activeLink?.subItems && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className='hidden lg:block overflow-hidden border-t border-gray-100'>
              <div className='py-8'>
                <div className='flex items-start gap-8'>
                  {/* Left: Category Info */}
                  <div className='w-64 shrink-0'>
                    <h3 className='text-lg font-bold text-gray-900 mb-2'>
                      {activeLink.name}
                    </h3>
                    <p className='text-sm text-gray-500 mb-4'>
                      Explore our curated safari experiences
                    </p>
                    <Link
                      href={activeLink.href}
                      className='inline-flex items-center gap-2 text-sm font-medium text-safari-green hover:text-safari-green/80 cursor-pointer'>
                      View all {activeLink.name}
                      <HiArrowRight className='w-4 h-4' />
                    </Link>
                  </div>

                  {/* Right: Sub-item Cards */}
                  <div className='flex-1 grid grid-cols-2 xl:grid-cols-3 gap-4'>
                    {activeLink.subItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setActiveMenu(null)}
                        className='group flex rounded-xl overflow-hidden bg-white border border-gray-200 hover:border-safari-green/40 shadow-sm hover:shadow-md transition-all cursor-pointer h-24'>
                        {/* Image */}
                        <div className='relative w-28 h-full shrink-0 overflow-hidden'>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className='object-cover group-hover:scale-110 transition-transform duration-300'
                          />
                        </div>
                        {/* Content */}
                        <div className='flex flex-col justify-center px-4 py-2'>
                          <h4 className='font-semibold text-gray-900 group-hover:text-safari-green transition-colors text-sm'>
                            {item.name}
                          </h4>
                          <p className='text-xs text-gray-500 mt-1 line-clamp-2'>
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
