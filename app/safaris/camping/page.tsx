import { CampingList } from "@/components/safaris/camping-list";

export default function CampingSafarisPage() {
  return (
    <main className='pt-20 min-h-screen bg-gray-50'>
      <div className='relative h-[40vh] md:h-[50vh] bg-gray-900 overflow-hidden'>
        <div
          className='absolute inset-0 bg-cover bg-center opacity-60'
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=2070')",
          }}
        />
        <div className='absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent' />
        <div className='absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto'>
          <h1 className='text-4xl md:text-6xl font-bold text-white mb-4'>
            Camping Safaris
          </h1>
          <p className='text-xl text-white/90 max-w-2xl'>
            Immerse yourself in nature with our authentic camping experiences.
          </p>
        </div>
      </div>

      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          <div className='md:col-span-2 flex flex-col'>
            <div className='bg-white rounded-2xl p-8 shadow-sm h-full'>
              <h2 className='text-2xl font-bold mb-4'>About Camping Safaris</h2>
              <p className='text-gray-600 leading-relaxed mb-4'>
                For the adventurous traveler, our Camping Safaris offer an
                authentic connection to the African wilderness. Sleep under the
                stars and wake up to the sounds of nature in our well-equipped
                campsites.
              </p>
              <p className='text-gray-600 leading-relaxed'>
                We provide all necessary camping gear, including spacious tents,
                comfortable mattresses, and sleeping bags. Our experienced cooks
                prepare delicious meals over open fires, creating a truly
                memorable bush dining experience.
              </p>
            </div>
          </div>

          <div className='flex flex-col'>
            <div className='bg-white rounded-2xl p-6 shadow-sm h-full'>
              <h3 className='text-xl font-bold mb-4'>Why Choose Camping?</h3>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Close to nature</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Budget-friendly</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Bonfire evenings</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Authentic experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className='container mx-auto px-4 pb-12'>
        <h2 className='text-3xl font-bold mb-8'>Available Packages</h2>
        <CampingList />
      </div>
    </main>
  );
}
