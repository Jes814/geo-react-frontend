import type { SearchHistoryProps } from "../../interfaces/interface"

export default function SearchHistory({
  items,
  selectedIds,
  onToggleSelect,
  onDeleteSelected,
  onView,
}: SearchHistoryProps) {
  return (
    <section className='p-6 space-y-4 bg-white shadow-md rounded-xl'>
      <h2 className='text-xl font-semibold text-gray-800'>Search History</h2>

      {items.length === 0 ? (
        <p className='text-sm text-gray-500'>No search history yet.</p>
      ) : (
        <div className='space-y-3'>
          {items.map((item) => {
            const isSelected = selectedIds.includes(item.id)

            return (
              <div
                key={item.id}
                className='flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50'
              >
                <input
                  type='checkbox'
                  className='w-4 h-4'
                  checked={isSelected}
                  onChange={() => onToggleSelect(item.id)}
                  onClick={(e) => e.stopPropagation()}
                />

                <div className='flex-1'>
                  <p className='font-medium text-gray-700'>{item.ip}</p>
                  <p className='text-xs text-gray-500'>
                    {new Date(item.date).toLocaleString()}
                  </p>
                </div>

                <button
                  type='button'
                  className='text-sm font-medium text-blue-600 hover:underline'
                  onClick={() => onView(item)} // 👈 pass the whole item
                >
                  View
                </button>
              </div>
            )
          })}
        </div>
      )}

      <button
        type='button'
        onClick={onDeleteSelected}
        className='px-4 py-2 mt-2 text-sm text-white bg-red-500 rounded-lg hover:bg-red-600 disabled:opacity-40'
        disabled={selectedIds.length === 0}
      >
        Delete Selected
      </button>
    </section>
  )
}
