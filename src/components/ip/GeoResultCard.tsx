import type { GeoResultCardProps } from "../../interfaces/interface"
import MapView from "./MapView"

export default function GeoResultCard({ geo }: GeoResultCardProps) {
  if (!geo) {
    return null
  }

  return (
    <section className='p-6 space-y-4 bg-white shadow-md rounded-xl'>
      <h2 className='text-xl font-semibold text-gray-800'>
        Geolocation Result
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
        <div>
          <p className='font-semibold'>Latitude:</p>
          <p className='text-gray-600'>{geo.latitude}</p>
        </div>
        <div>
          <p className='font-semibold'>Longitude:</p>
          <p className='text-gray-600'>{geo.longitude}</p>
        </div>
      </div>

      {/* Map placeholder for later */}
      <MapView geo={geo} />
    </section>
  )
}
