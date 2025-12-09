import type { IpSearchFormProps } from "../../interfaces/interface"

export default function IpSearchForm({
  value,
  error,
  onChange,
  onSubmit,
}: IpSearchFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <section className='p-6 space-y-4 bg-white shadow-md rounded-xl'>
      <form onSubmit={handleSubmit} className='space-y-3'>
        <label className='text-lg font-semibold text-gray-800'>
          Search IP Address
        </label>

        <div className='flex flex-col gap-3 sm:flex-row'>
          <input
            type='text'
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder='Enter IP address (e.g., 8.8.8.8)'
            className='flex-1 px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500'
          />

          <button
            type='submit'
            className='px-5 py-2 font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700'
          >
            Search
          </button>
        </div>

        {error && <p className='text-sm font-medium text-red-600'>{error}</p>}
      </form>
    </section>
  )
}
