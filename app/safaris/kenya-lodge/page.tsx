import { KenyaLodgeList } from "@/components/safaris/kenya-lodge-list";

export default function KenyaLodgeSafarisPage() {
  return (
    <main className='pt-20 min-h-screen bg-gray-50'>
      <div className='relative h-[40vh] md:h-[50vh] bg-gray-900 overflow-hidden'>
        <div
          className='absolute inset-0 bg-cover bg-center opacity-60'
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070')",
          }}
        />
        <div className='absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent' />
        <div className='absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto'>
          <h1 className='text-4xl md:text-6xl font-bold text-white mb-4'>
            Kenya Lodge Safaris
          </h1>
          <p className='text-xl text-white/90 max-w-2xl'>
            Experience the wild in comfort and style with our premium lodge
            safaris.
          </p>
        </div>
      </div>

      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          <div className='md:col-span-2 flex flex-col'>
            <div className='bg-white rounded-2xl p-8 shadow-sm h-full'>
              <h2 className='text-2xl font-bold mb-4'>About Lodge Safaris</h2>
              <p className='text-gray-600 leading-relaxed mb-4'>
                Our Kenya Lodge Safaris offer the perfect blend of adventure and
                luxury. After a thrilling day of game viewing in Kenya&apos;s
                premier national parks, retreat to the comfort of world-class
                lodges and tented camps.
              </p>
              <p className='text-gray-600 leading-relaxed'>
                Enjoy gourmet meals, swimming pools, and comfortable beds while
                being surrounded by the sounds of the African bush. These
                safaris are ideal for families, couples, and anyone who wants to
                experience the magic of Africa without compromising on comfort.
              </p>
            </div>
          </div>

          <div className='flex flex-col'>
            <div className='bg-white rounded-2xl p-6 shadow-sm h-full'>
              <h3 className='text-xl font-bold mb-4'>
                Why Choose Lodge Safari?
              </h3>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Premium accommodation</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Full board meals</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Swimming pools & amenities</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Secure & comfortable</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className='container mx-auto px-4 pb-12'>
        <h2 className='text-3xl font-bold mb-8'>Available Packages</h2>
        <KenyaLodgeList />
      </div>
    </main>
  );
}
