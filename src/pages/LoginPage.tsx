import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { login } from "../services/authApi"

export default function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("test@example.com")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email || !password) {
      setError("Please enter your email and password.")
      return
    }

    try {
      setIsSubmitting(true)
      const res = await login({ email, password })

      // Optionally store token
      localStorage.setItem("token", res.token)
      localStorage.setItem("email", res.email)

      // Redirect to homepage
      navigate("/home")
    } catch (err: any) {
      setError(err.message || "Invalid credentials.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen p-4 bg-gray-100'>
      <div className='w-full max-w-md p-8 space-y-6 bg-white shadow-lg rounded-xl'>
        {/* Logo / Title */}
        <div className='text-center'>
          <p className='mt-1 text-gray-500'>Please login to continue</p>
        </div>

        {/* Form */}
        <form className='space-y-5' onSubmit={handleSubmit}>
          <div>
            <label className='block mb-1 text-sm font-medium text-gray-700'>
              Email
            </label>
            <input
              type='email'
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='you@example.com'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className='block mb-1 text-sm font-medium text-gray-700'>
              Password
            </label>
            <input
              type='password'
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='••••••••'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className='text-sm font-medium text-red-600'>{error}</p>}

          <button
            type='submit'
            disabled={isSubmitting}
            className='w-full py-2 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60'
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  )
}
