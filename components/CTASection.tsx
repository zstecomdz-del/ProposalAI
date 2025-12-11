'use client'

import { useEffect, useRef, useState } from 'react'

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.2 }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle email submission
    console.log('Email submitted:', email)
    setEmail('')
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-secondary" />

      {/* Orange accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <span className="reveal text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-6 block">
          Get Started
        </span>

        <h2 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 delay-100">
          Stop Writing.<br />
          <span className="text-gradient">Start Speaking.</span>
        </h2>

        <p className="reveal text-text-secondary text-lg lg:text-xl max-w-2xl mx-auto mb-12 delay-200">
          Join thousands of professionals who've already transformed their proposal workflow.
          Start free, no credit card required.
        </p>

        {/* Email form */}
        <form
          onSubmit={handleSubmit}
          className="reveal flex flex-col sm:flex-row gap-4 max-w-lg mx-auto delay-300"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all duration-300"
            required
          />
          <button
            type="submit"
            className="btn-glow bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full text-lg font-semibold tracking-wide transition-all duration-300 whitespace-nowrap"
          >
            Get Early Access
          </button>
        </form>

        {/* Trust badges */}
        <p className="reveal text-text-muted text-sm mt-8 delay-400">
          Free forever for up to 5 proposals/month
        </p>
      </div>
    </section>
  )
}
