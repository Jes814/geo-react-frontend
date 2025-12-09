import { api } from "../lib/api"

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  email: string
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  try {
    const res = await api.post("/auth/login", payload)
    const data = res.data

    if (!data.success) {
      throw new Error(data.message || "Login failed")
    }

    return {
      token: data.data.token,
      email: data.data.email,
    }
  } catch (err: any) {
    const message =
      err?.response?.data?.message ||
      err?.message ||
      "Unable to login. Please try again."
    throw new Error(message)
  }
}
