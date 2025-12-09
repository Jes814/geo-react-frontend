import type { YourIpCardProps } from "../../interfaces/interface"

export default function YourIpCard({ geo, onReset }: YourIpCardProps) {
  return (
    <section className='p-6 bg-white shadow-md rounded-xl'>
      <h2 className='mb-4 text-xl font-semibold text-gray-800'>
        Your IP Information
      </h2>

      <div className='grid grid-cols-1 gap-4 text-gray-700 sm:grid-cols-2'>
        <div>
          <p className='font-semibold'>IP Address:</p>
          <p className='text-gray-600'>{geo.ip}</p>
        </div>
        <div>
          <p className='font-semibold'>City:</p>
          <p className='text-gray-600'>{geo.city}</p>
        </div>
        <div>
          <p className='font-semibold'>Country:</p>
          <p className='text-gray-600'>{geo.country}</p>
        </div>
        <div>
          <p className='font-semibold'>Timezone:</p>
          <p className='text-gray-600'>{geo.timezone}</p>
        </div>
      </div>

      <button
        type='button'
        onClick={onReset}
        className='mt-4 text-sm font-medium text-blue-600 hover:underline'
      >
        Reset to Your IP
      </button>
    </section>
  )
}
