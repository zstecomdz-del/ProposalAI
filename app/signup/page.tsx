'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SignUpPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
  }>({})

  const getPasswordStrength = (pass: string) => {
    let strength = 0
    if (pass.length >= 8) strength++
    if (/[A-Z]/.test(pass)) strength++
    if (/[0-9]/.test(pass)) strength++
    if (/[^A-Za-z0-9]/.test(pass)) strength++
    return strength
  }

  const passwordStrength = getPasswordStrength(password)

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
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
      console.log('Sign up:', { name, email, password })
      // Redirect or handle signup response
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-primary flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-secondary" />

        {/* Orange glow */}
        <div className="absolute bottom-1/3 left-1/3 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24">
          <Link href="/" className="mb-12">
            <span className="font-display text-3xl font-bold tracking-tight">
              Proposal<span className="text-accent">AI</span>
            </span>
          </Link>

          <h1 className="font-display text-5xl xl:text-6xl font-bold tracking-tight mb-6">
            Start creating<br />
            <span className="text-gradient">today</span>
          </h1>

          <p className="text-text-secondary text-lg xl:text-xl max-w-md leading-relaxed">
            Join thousands of professionals who create stunning proposals in seconds, not hours.
          </p>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8">
            <div>
              <div className="font-display text-4xl font-bold text-gradient">10k+</div>
              <div className="text-text-secondary mt-1">Proposals created</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold text-gradient">50%</div>
              <div className="text-text-secondary mt-1">Time saved</div>
            </div>
          </div>

          {/* Decorative lines */}
          <div className="mt-12 space-y-3">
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
            <h2 className="font-display text-3xl font-bold mb-2">Create account</h2>
            <p className="text-text-secondary">
              Already have an account?{' '}
              <Link href="/login" className="text-accent hover:text-accent-hover transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors({ ...errors, name: undefined })
                }}
                className={`w-full px-4 py-4 rounded-xl bg-secondary border ${
                  errors.name ? 'border-red-500' : 'border-white/10 focus:border-accent/50'
                } text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all duration-300`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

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
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors text-sm"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-500">{errors.password}</p>
              )}

              {/* Password strength indicator */}
              {password && (
                <div className="mt-3">
                  <div className="flex gap-1.5 mb-2">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          passwordStrength >= level
                            ? level <= 1
                              ? 'bg-red-500'
                              : level <= 2
                              ? 'bg-yellow-500'
                              : level <= 3
                              ? 'bg-accent'
                              : 'bg-green-500'
                            : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-text-muted">
                    {passwordStrength <= 1 && 'Weak'}
                    {passwordStrength === 2 && 'Fair'}
                    {passwordStrength === 3 && 'Good'}
                    {passwordStrength >= 4 && 'Strong'}
                    {' - '}Use 8+ characters, uppercase, numbers & symbols
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-secondary mb-2">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined })
                }}
                className={`w-full px-4 py-4 rounded-xl bg-secondary border ${
                  errors.confirmPassword ? 'border-red-500' : 'border-white/10 focus:border-accent/50'
                } text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all duration-300`}
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-500">{errors.confirmPassword}</p>
              )}
              {confirmPassword && password === confirmPassword && !errors.confirmPassword && (
                <p className="mt-2 text-sm text-green-500">Passwords match</p>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-glow bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 relative overflow-hidden mt-2"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-text-muted text-sm">or sign up with</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social signups */}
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
            By creating an account, you agree to our{' '}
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
