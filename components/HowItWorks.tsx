'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Record',
    description: 'Speak your proposal naturally. Describe the project, scope, pricing, and timeline in your own words.',
  },
  {
    number: '02',
    title: 'Generate',
    description: 'Our AI transforms your voice into professional, polished proposal copy with perfect structure.',
  },
  {
    number: '03',
    title: 'Export',
    description: 'Download your finished proposal as a beautiful PDF, ready to send to clients instantly.',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-32 bg-primary"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="reveal text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
            How It Works
          </span>
          <h2 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight delay-100">
            Three steps to<br />
            <span className="text-gradient">professional proposals</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`reveal card-hover group relative p-8 lg:p-10 rounded-2xl bg-secondary/50 border border-white/5 delay-${(index + 2) * 100}`}
            >
              {/* Step number */}
              <span className="text-8xl font-display font-bold text-white/5 absolute top-4 right-6 group-hover:text-accent/10 transition-colors duration-500">
                {step.number}
              </span>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-display text-2xl lg:text-3xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Connector line (desktop) */}
        <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </section>
  )
}
