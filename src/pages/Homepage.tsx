import useIpTracker from "../hooks/useIpTracker"
import HomeHeader from "../components/ip/HomeHeader"
import YourIpCard from "../components/ip/YourIpCard"
import IpSearchForm from "../components/ip/IpSearchForm"
import GeoResultCard from "../components/ip/GeoResultCard"
import SearchHistory from "../components/ip/SearchHistory"

export default function HomePage() {
  const {
    userGeo,
    currentGeo,
    ipInput,
    error,
    history,
    selectedIds,
    isInitialLoading,
    isSearching,
    isDeleting,
    setIpInput,
    handleLogout,
    handleResetToUserIp,
    handleSearch,
    handleHistoryView,
    handleToggleSelect,
    handleDeleteSelected,
  } = useIpTracker()

  if (isInitialLoading && !userGeo) {
    return (
      <div className='flex items-center justify-center min-h-screen bg-gray-100'>
        <p className='text-gray-600'>Loading geolocation data…</p>
      </div>
    )
  }

  return (
    <div className='flex justify-center min-h-screen p-4 bg-gray-100'>
      <div className='w-full max-w-3xl space-y-6'>
        <HomeHeader
          isSearching={isSearching}
          isDeleting={isDeleting}
          onLogout={handleLogout}
        />

        {userGeo && <YourIpCard geo={userGeo} onReset={handleResetToUserIp} />}

        <IpSearchForm
          value={ipInput}
          error={error}
          onChange={setIpInput}
          onSubmit={handleSearch}
        />

        <GeoResultCard geo={currentGeo} />

        <SearchHistory
          items={history}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onDeleteSelected={handleDeleteSelected}
          onView={handleHistoryView}
        />
      </div>
    </div>
  )
}
