'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    // Simulate API call - replace with actual backend
    setTimeout(() => {
      setIsLoading(false)
      console.log('Login:', { email, password })
      // Redirect or handle login response
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-primary flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-secondary" />

        {/* Orange glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24">
          <Link href="/" className="mb-12">
            <span className="font-display text-3xl font-bold tracking-tight">
              Proposal<span className="text-accent">AI</span>
            </span>
          </Link>

          <h1 className="font-display text-5xl xl:text-6xl font-bold tracking-tight mb-6">
            Welcome<br />
            <span className="text-gradient">back</span>
          </h1>

          <p className="text-text-secondary text-lg xl:text-xl max-w-md leading-relaxed">
            Sign in to continue creating professional proposals with just your voice.
          </p>

          {/* Decorative lines */}
          <div className="mt-16 space-y-3">
            <div className="h-1 w-32 bg-gradient-to-r from-accent to-transparent rounded-full" />
            <div className="h-1 w-20 bg-gradient-to-r from-accent/50 to-transparent rounded-full" />
            <div className="h-1 w-12 bg-gradient-to-r from-accent/30 to-transparent rounded-full" />
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <Link href="/">
              <span className="font-display text-2xl font-bold tracking-tight">
                Proposal<span className="text-accent">AI</span>
              </span>
            </Link>
          </div>

          {/* Form header */}
          <div className="mb-10">
            <h2 className="font-display text-3xl font-bold mb-2">Sign in</h2>
            <p className="text-text-secondary">
              Don't have an account?{' '}
              <Link href="/signup" className="text-accent hover:text-accent-hover transition-colors">
                Sign up
              </Link>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors({ ...errors, email: undefined })
                }}
                className={`w-full px-4 py-4 rounded-xl bg-secondary border ${
                  errors.email ? 'border-red-500' : 'border-white/10 focus:border-accent/50'
                } text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all duration-300`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors({ ...errors, password: undefined })
                  }}
                  className={`w-full px-4 py-4 pr-12 rounded-xl bg-secondary border ${
                    errors.password ? 'border-red-500' : 'border-white/10 focus:border-accent/50'
                  } text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all duration-300`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-500">{errors.password}</p>
              )}
            </div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-glow bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 relative overflow-hidden"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-text-muted text-sm">or continue with</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social logins */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-secondary border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
            >
              <span className="font-semibold text-white">Google</span>
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-secondary border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
            >
              <span className="font-semibold text-white">GitHub</span>
            </button>
          </div>

          {/* Footer */}
          <p className="mt-10 text-center text-text-muted text-sm">
            By signing in, you agree to our{' '}
            <Link href="/terms" className="text-text-secondary hover:text-white transition-colors">
              Terms
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-text-secondary hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
