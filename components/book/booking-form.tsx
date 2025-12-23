"use client";

import { useSearchParams } from "next/navigation";
import * as motion from "motion/react-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, ArrowRight, X } from "lucide-react";
import Link from "next/link";

const safariOptions = [
  { value: "kenya-lodge", label: "Kenya Lodge Safari" },
  { value: "camping", label: "Camping Safari" },
  { value: "tanzania", label: "Tanzania Safari" },
  { value: "flying", label: "Flying Safari" },
  { value: "honeymoon", label: "Honeymoon Safari" },
  { value: "mt-kenya", label: "Mt. Kenya Climbing" },
  { value: "mt-kilimanjaro", label: "Mt. Kilimanjaro Climbing" },
  { value: "day-trip", label: "Day Trip from Nairobi" },
  { value: "custom", label: "Custom Safari" },
];

export function BookingForm() {
  const searchParams = useSearchParams();
  const tourSlug = searchParams.get("tour");
  const tourName = searchParams.get("name");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className='lg:col-span-2'>
      <div className='bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-6 md:p-10'>
        {/* Selected Tour Banner */}
        {tourName && (
          <div className='mb-4 sm:mb-6 p-3 sm:p-4 bg-safari-green/5 border border-safari-green/20 rounded-xl sm:rounded-2xl'>
            <div className='flex items-start justify-between gap-3'>
              <div>
                <p className='text-xs text-safari-green font-medium uppercase tracking-wider mb-1'>
                  Selected Tour
                </p>
                <p className='font-semibold text-gray-900'>{tourName}</p>
              </div>
              <Link
                href='/book'
                className='p-1.5 rounded-full hover:bg-gray-100 transition-colors'
                title='Clear selection'>
                <X className='w-4 h-4 text-gray-400' />
              </Link>
            </div>
          </div>
        )}

        <div className='mb-6 sm:mb-8'>
          <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2'>
            Safari Inquiry Form
          </h2>
          <p className='text-gray-600'>
            {tourName
              ? "Complete the form below to book this safari."
              : "Tell us about your dream safari and we'll make it happen."}
          </p>
        </div>

        <form className='space-y-5 sm:space-y-6'>
          {/* Personal Information */}
          <div>
            <h3 className='text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-2'>
              <span className='w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-safari-green text-white text-[10px] sm:text-xs flex items-center justify-center'>
                1
              </span>
              <span>Personal Information</span>
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <Input
                placeholder='First Name *'
                className='h-12 rounded-xl border-gray-200 focus:border-safari-green focus:ring-safari-green'
              />
              <Input
                placeholder='Last Name *'
                className='h-12 rounded-xl border-gray-200 focus:border-safari-green focus:ring-safari-green'
              />
              <Input
                type='email'
                placeholder='Email Address *'
                className='h-12 rounded-xl border-gray-200 focus:border-safari-green focus:ring-safari-green'
              />
              <Input
                type='tel'
                placeholder='Phone Number'
                className='h-12 rounded-xl border-gray-200 focus:border-safari-green focus:ring-safari-green'
              />
            </div>
          </div>

          {/* Trip Details */}
          <div>
            <h3 className='text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-2'>
              <span className='w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-safari-green text-white text-[10px] sm:text-xs flex items-center justify-center'>
                2
              </span>
              <span>Trip Details</span>
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {tourSlug ? (
                <input type='hidden' name='tour' value={tourSlug} />
              ) : (
                <Select>
                  <SelectTrigger className='h-12 rounded-xl border-gray-200'>
                    <SelectValue placeholder='Safari Type *' />
                  </SelectTrigger>
                  <SelectContent>
                    {safariOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              <Select>
                <SelectTrigger className='h-12 rounded-xl border-gray-200'>
                  <SelectValue placeholder='Number of Travelers *' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1'>1 Person</SelectItem>
                  <SelectItem value='2'>2 People</SelectItem>
                  <SelectItem value='3-4'>3-4 People</SelectItem>
                  <SelectItem value='5-6'>5-6 People</SelectItem>
                  <SelectItem value='7-10'>7-10 People</SelectItem>
                  <SelectItem value='10+'>10+ People</SelectItem>
                </SelectContent>
              </Select>
              <div className='relative'>
                <Input
                  type='date'
                  placeholder='Preferred Start Date'
                  className='h-12 rounded-xl border-gray-200 focus:border-safari-green focus:ring-safari-green'
                />
                <Calendar className='absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
              </div>
              <Select>
                <SelectTrigger className='h-12 rounded-xl border-gray-200'>
                  <SelectValue placeholder='Trip Duration' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1-2'>1-2 Days</SelectItem>
                  <SelectItem value='3-4'>3-4 Days</SelectItem>
                  <SelectItem value='5-7'>5-7 Days</SelectItem>
                  <SelectItem value='8-10'>8-10 Days</SelectItem>
                  <SelectItem value='10+'>10+ Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Budget & Preferences */}
          <div>
            <h3 className='text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-2'>
              <span className='w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-safari-green text-white text-[10px] sm:text-xs flex items-center justify-center'>
                3
              </span>
              <span>Budget & Preferences</span>
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <Select>
                <SelectTrigger className='h-12 rounded-xl border-gray-200'>
                  <SelectValue placeholder='Budget Range (per person)' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='500-1000'>$500 - $1,000</SelectItem>
                  <SelectItem value='1000-2000'>$1,000 - $2,000</SelectItem>
                  <SelectItem value='2000-3000'>$2,000 - $3,000</SelectItem>
                  <SelectItem value='3000-5000'>$3,000 - $5,000</SelectItem>
                  <SelectItem value='5000+'>$5,000+</SelectItem>
                  <SelectItem value='flexible'>Flexible</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className='h-12 rounded-xl border-gray-200'>
                  <SelectValue placeholder='Accommodation Type' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='budget'>Budget Camping</SelectItem>
                  <SelectItem value='mid'>Mid-Range Lodge</SelectItem>
                  <SelectItem value='luxury'>Luxury Lodge</SelectItem>
                  <SelectItem value='mixed'>Mixed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <h3 className='text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-2'>
              <span className='w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-safari-green text-white text-[10px] sm:text-xs flex items-center justify-center'>
                4
              </span>
              <span>Additional Information</span>
            </h3>
            <Textarea
              placeholder='Any special requests or details? (optional)'
              className='min-h-32 rounded-xl border-gray-200 focus:border-safari-green focus:ring-safari-green resize-none'
            />
          </div>

          {/* Submit Button */}
          <div className='pt-2 sm:pt-4'>
            <Button
              type='submit'
              size='lg'
              className='w-full bg-safari-green hover:bg-safari-green/90 text-white rounded-full px-8 sm:px-10 h-12 sm:h-14 text-sm sm:text-base font-semibold shadow-lg shadow-safari-green/25'>
              Submit Inquiry
              <ArrowRight className='w-5 h-5 ml-2' />
            </Button>
            <p className='text-xs text-gray-500 mt-4'>
              By submitting this form, you agree to our terms and privacy
              policy. We&apos;ll respond within 24 hours.
            </p>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
