'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) {
      setError('Email is required')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email')
      return
    }

    setIsLoading(true)
    setError('')

    // Simulate API call - replace with actual backend
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
      console.log('Password reset requested for:', email)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-primary flex items-center justify-center px-6 py-12">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/">
            <span className="font-display text-2xl font-bold tracking-tight">
              Proposal<span className="text-accent">AI</span>
            </span>
          </Link>
        </div>

        {!isSubmitted ? (
          <>
            {/* Header */}
            <div className="text-center mb-10">
              <h1 className="font-display text-3xl font-bold mb-3">Reset password</h1>
              <p className="text-text-secondary">
                Enter your email and we'll send you a link to reset your password.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    setError('')
                  }}
                  className={`w-full px-4 py-4 rounded-xl bg-secondary border ${
                    error ? 'border-red-500' : 'border-white/10 focus:border-accent/50'
                  } text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all duration-300`}
                  placeholder="you@example.com"
                />
                {error && (
                  <p className="mt-2 text-sm text-red-500">{error}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-glow bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  'Send reset link'
                )}
              </button>
            </form>
          </>
        ) : (
          /* Success state */
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-accent/20 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="text-white text-2xl">✓</span>
              </div>
            </div>

            <h1 className="font-display text-3xl font-bold mb-3">Check your email</h1>
            <p className="text-text-secondary mb-8">
              We've sent a password reset link to<br />
              <span className="text-white font-medium">{email}</span>
            </p>

            <button
              onClick={() => {
                setIsSubmitted(false)
                setEmail('')
              }}
              className="text-accent hover:text-accent-hover transition-colors"
            >
              Didn't receive it? Try again
            </button>
          </div>
        )}

        {/* Back to login */}
        <div className="mt-10 text-center">
          <Link
            href="/login"
            className="text-text-secondary hover:text-white transition-colors inline-flex items-center gap-2"
          >
            <span>←</span> Back to sign in
          </Link>
        </div>
      </div>
    </main>
  )
}
