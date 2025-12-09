import { Routes, Route, Navigate } from "react-router-dom"
import LoginPage from "../pages/LoginPage"
import HomePage from "../pages/Homepage"
import ProtectedRoute from "./ProtectedRoute"
import GuestRoute from "./GuestRoute"

export default function AppRoutes() {
  return (
    <Routes>
      {/* Not logged in routes */}
      <Route element={<GuestRoute />}>
        <Route path='/' element={<LoginPage />} />
      </Route>

      {/* Logged-in routes */}
      <Route element={<ProtectedRoute />}>
        <Route path='/home' element={<HomePage />} />
      </Route>

      {/* Fallback */}
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}
