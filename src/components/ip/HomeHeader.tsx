import type { HomeHeaderProps } from "../../interfaces/interface"

export default function HomeHeader({
  isSearching,
  isDeleting,
  onLogout,
}: HomeHeaderProps) {
  return (
    <header className='flex items-start justify-between gap-4'>
      <div>
        <h1 className='text-3xl font-bold text-gray-800'>
          IP Geolocation Tracker
        </h1>
        <p className='mt-1 text-gray-600'>
          Search, track, and view geolocation data instantly.
        </p>

        {isSearching && (
          <p className='mt-1 text-xs text-blue-600'>Searching…</p>
        )}

        {isDeleting && (
          <p className='mt-1 text-xs text-red-500'>Deleting history…</p>
        )}
      </div>

      <button
        type='button'
        onClick={onLogout}
        className='h-10 px-4 py-2 mt-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100'
      >
        Logout
      </button>
    </header>
  )
}
