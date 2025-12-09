import { useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import type { GeoInfo } from "../../interfaces/interface"

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function RecenterOnGeo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap()

  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), {
      animate: true,
    })
  }, [lat, lng, map])

  return null
}

export default function MapView({ geo }: { geo: GeoInfo }) {
  const lat = Number(geo.latitude)
  const lng = Number(geo.longitude)

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return (
      <div className='flex items-center justify-center mt-4 text-gray-600 bg-gray-200 rounded-xl h-60'>
        <p className='text-sm'>No valid coordinates to show on the map.</p>
      </div>
    )
  }

  return (
    <div className='mt-4 overflow-hidden border border-gray-200 rounded-xl'>
      <MapContainer
        center={[lat, lng]} // initial center
        zoom={13}
        style={{ height: "240px", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />

        {/* Recenter when lat/lng change */}
        <RecenterOnGeo lat={lat} lng={lng} />

        <Marker position={[lat, lng]} icon={markerIcon}>
          <Popup>
            <div className='text-sm'>
              <p className='font-semibold'>{geo.ip}</p>
              <p>
                {geo.city}, {geo.country}
              </p>
              <p className='text-xs text-gray-500'>
                Lat: {lat}, Lng: {lng}
              </p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
