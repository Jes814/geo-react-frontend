import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

import type { GeoInfo, HistoryItem } from "../interfaces/interface"
import {
  fetchUserGeo,
  fetchHistory,
  searchIp,
  deleteHistory,
  getGeoByIp,
} from "../services/ipApi"
import { isValidIp } from "../utils/ipValidation"

export function useIpTracker() {
  const navigate = useNavigate()

  const [userGeo, setUserGeo] = useState<GeoInfo | null>(null)
  const [currentGeo, setCurrentGeo] = useState<GeoInfo | null>(null)

  const [ipInput, setIpInput] = useState("")
  const [error, setError] = useState<string | null>(null)

  const [history, setHistory] = useState<HistoryItem[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  // ---- logout ----
  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("email")
    navigate("/", { replace: true })
  }

  // ---- initial load ----
  useEffect(() => {
    const loadInitial = async () => {
      try {
        setIsInitialLoading(true)
        setError(null)

        const [user, historyData] = await Promise.all([
          fetchUserGeo(),
          fetchHistory(),
        ])

        setUserGeo(user)
        setCurrentGeo(user)
        setHistory(historyData)
      } catch (err) {
        console.error(err)
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load initial data from server."
        )
      } finally {
        setIsInitialLoading(false)
      }
    }

    loadInitial()
  }, [])

  // ---- reset to logged user's IP ----
  const handleResetToUserIp = () => {
    if (!userGeo) return
    setCurrentGeo(userGeo)
    setError(null)
    setIpInput("")
  }

  // ---- search IP ----
  const handleSearch = async () => {
    const trimmed = ipInput.trim()

    if (!trimmed) {
      setError("Please enter an IP address.")
      return
    }

    if (!isValidIp(trimmed)) {
      setError("Please enter a valid IP address.")
      return
    }

    try {
      setIsSearching(true)
      setError(null)

      const geo = await searchIp(trimmed)
      setCurrentGeo(geo)

      const historyData = await fetchHistory()
      setHistory(historyData)

      setIpInput("")
    } catch (err) {
      console.error(err)
      setError(
        err instanceof Error ? err.message : "Failed to search IP address."
      )
    } finally {
      setIsSearching(false)
    }
  }

  const handleHistoryView = (item: HistoryItem) => {
    setCurrentGeo({
      ip: item.ip,
      city: item.city,
      country: item.country,
      timezone: item.timezone,
      latitude: item.latitude,
      longitude: item.longitude,
    })
  }

  // ---- checkbox toggle ----
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleDeleteSelected = async () => {
    if (!selectedIds.length) return

    try {
      setIsDeleting(true)
      setError(null)

      await deleteHistory(selectedIds) // 👈 send ids
      const historyData = await fetchHistory()
      setHistory(historyData)
      setSelectedIds([])
    } catch (err) {
      console.error(err)
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete selected history."
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return {
    // state
    userGeo,
    currentGeo,
    ipInput,
    error,
    history,
    selectedIds,
    isInitialLoading,
    isSearching,
    isDeleting,

    // setters
    setIpInput,

    // handlers
    handleLogout,
    handleResetToUserIp,
    handleSearch,
    handleHistoryView,
    handleToggleSelect,
    handleDeleteSelected,
  }
}

export default useIpTracker
