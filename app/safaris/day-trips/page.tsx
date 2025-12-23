import { DayTripsList } from "@/components/safaris/day-trips-list";

export default function DaySafarisPage() {
  return (
    <main className='pt-20 min-h-screen bg-gray-50'>
      <div className='relative h-[40vh] md:h-[50vh] bg-gray-900 overflow-hidden'>
        <div
          className='absolute inset-0 bg-cover bg-center opacity-60'
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1547970810-dc1eac37d174?q=80&w=2070')",
          }}
        />
        <div className='absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent' />
        <div className='absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto'>
          <h1 className='text-4xl md:text-6xl font-bold text-white mb-4'>
            Day Safaris
          </h1>
          <p className='text-xl text-white/90 max-w-2xl'>
            Perfect short adventures from Nairobi to experience Kenya&apos;s
            wildlife.
          </p>
        </div>
      </div>

      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          <div className='md:col-span-2 flex flex-col'>
            <div className='bg-white rounded-2xl p-8 shadow-sm h-full'>
              <h2 className='text-2xl font-bold mb-4'>About Day Safaris</h2>
              <p className='text-gray-600 leading-relaxed mb-4'>
                Short on time? Our Day Safaris are designed to give you a taste
                of Kenya&apos;s wildlife and landscapes within a single day.
                Perfect for business travelers or those with limited time in
                Nairobi.
              </p>
              <p className='text-gray-600 leading-relaxed'>
                Visit Nairobi National Park, the only wildlife capital in the
                world, or take a day trip to Lake Nakuru, Hell&apos;s Gate, or
                Amboseli. We ensure you make the most of every hour with our
                expert guides.
              </p>
            </div>
          </div>

          <div className='flex flex-col'>
            <div className='bg-white rounded-2xl p-6 shadow-sm h-full'>
              <h3 className='text-xl font-bold mb-4'>Popular Destinations</h3>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Nairobi National Park</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Lake Nakuru</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Hell&apos;s Gate & Naivasha</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Amboseli Day Trip</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className='container mx-auto px-4 pb-12'>
        <h2 className='text-3xl font-bold mb-8'>Available Packages</h2>
        <DayTripsList />
      </div>
    </main>
  );
}
