'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-primary/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold tracking-tight">
              Proposal<span className="text-accent">AI</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/#features"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide"
            >
              How it Works
            </Link>
            <Link
              href="/pricing"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide"
            >
              Pricing
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden sm:block text-text-secondary hover:text-white transition-colors duration-300 text-sm font-medium"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="btn-glow bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
            >
              Start Free
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
