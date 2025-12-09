import { api } from "../lib/api"
import type { GeoInfo, HistoryItem } from "../interfaces/interface"

async function handleResponse<T>(promise: Promise<any>): Promise<T> {
  try {
    const res = await promise
    const data = res.data
    if (data?.success === false) {
      throw new Error(data.message || "Request failed")
    }
    return data.data as T
  } catch (err: any) {
    const message =
      err?.response?.data?.message ||
      err?.message ||
      "Something went wrong with the request."
    throw new Error(message)
  }
}

export function fetchUserGeo(): Promise<GeoInfo> {
  return handleResponse<GeoInfo>(api.get("/me"))
}

export function searchIp(ip: string): Promise<GeoInfo> {
  return handleResponse<GeoInfo>(api.post("/search", { ip }))
}

export function fetchHistory(): Promise<HistoryItem[]> {
  return handleResponse<HistoryItem[]>(api.get("/history"))
}

export function deleteHistory(ids: string[]): Promise<void> {
  return handleResponse<void>(api.post("/history/delete", { ids }))
}

export function getGeoByIp(ip: string): Promise<GeoInfo> {
  return handleResponse<GeoInfo>(api.get(`/geo/${ip}`))
}
