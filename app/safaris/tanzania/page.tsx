import { TanzaniaList } from "@/components/safaris/tanzania-list";

export default function TanzaniaSafarisPage() {
  return (
    <main className='pt-20 min-h-screen bg-gray-50'>
      <div className='relative h-[40vh] md:h-[50vh] bg-gray-900 overflow-hidden'>
        <div
          className='absolute inset-0 bg-cover bg-center opacity-60'
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1515205244153-fce4e5d8bc49?q=80&w=2076')",
          }}
        />
        <div className='absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent' />
        <div className='absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto'>
          <h1 className='text-4xl md:text-6xl font-bold text-white mb-4'>
            Tanzania Safaris
          </h1>
          <p className='text-xl text-white/90 max-w-2xl'>
            Explore the endless plains of the Serengeti and the wonders of
            Ngorongoro.
          </p>
        </div>
      </div>

      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          <div className='md:col-span-2 flex flex-col'>
            <div className='bg-white rounded-2xl p-8 shadow-sm h-full'>
              <h2 className='text-2xl font-bold mb-4'>
                About Tanzania Safaris
              </h2>
              <p className='text-gray-600 leading-relaxed mb-4'>
                Tanzania offers some of the most spectacular wildlife viewing in
                Africa. From the vast plains of the Serengeti, home to the Great
                Migration, to the unique ecosystem of the Ngorongoro Crater.
              </p>
              <p className='text-gray-600 leading-relaxed'>
                Our Tanzania safaris are carefully curated to show you the best
                of the Northern Circuit, including Tarangire&apos;s elephants
                and Lake Manyara&apos;s tree-climbing lions. Combine with
                Zanzibar for the ultimate bush and beach holiday.
              </p>
            </div>
          </div>

          <div className='flex flex-col'>
            <div className='bg-white rounded-2xl p-6 shadow-sm h-full'>
              <h3 className='text-xl font-bold mb-4'>Highlights</h3>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Serengeti National Park</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Ngorongoro Crater</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Tarangire National Park</span>
                </li>
                <li className='flex items-center gap-3 text-gray-600'>
                  <span className='w-2 h-2 bg-safari-green rounded-full' />
                  <span>Lake Manyara</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className='container mx-auto px-4 pb-12'>
        <h2 className='text-3xl font-bold mb-8'>Available Packages</h2>
        <TanzaniaList />
      </div>
    </main>
  );
}
