export interface GeoInfo {
  ip: string
  city: string
  country: string
  timezone: string
  latitude: number | string
  longitude: number | string
}

export interface HistoryItem extends GeoInfo {
  id: string
  date: string
}

export interface SearchHistoryProps {
  items: HistoryItem[]
  selectedIds: string[]
  onToggleSelect: (id: string) => void
  onDeleteSelected: () => void
  onView: (item: HistoryItem) => void
}

export interface GeoResultCardProps {
  geo: GeoInfo | null
}

export interface HomeHeaderProps {
  isSearching: boolean
  isDeleting: boolean
  onLogout: () => void
}

export interface IpSearchFormProps {
  value: string
  error: string | null
  onChange: (value: string) => void
  onSubmit: () => void
}

export interface YourIpCardProps {
  geo: GeoInfo
  onReset: () => void
}
