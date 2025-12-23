import { Suspense } from "react";
import { BookingHero, BookingForm, BookingSidebar } from "@/components/book";

export default function BookPage() {
  return (
    <main className='min-h-screen bg-gray-50'>
      <BookingHero />

      {/* Main Content */}
      <section className='relative -mt-16 sm:-mt-20 pb-12 sm:pb-20'>
        <div className='container mx-auto px-4 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8'>
            <Suspense
              fallback={
                <div className='lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 md:p-10 animate-pulse h-96' />
              }>
              <BookingForm />
            </Suspense>
            <BookingSidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
