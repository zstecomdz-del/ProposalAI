'use client'

import { useEffect, useRef } from 'react'

const features = [
  {
    title: 'Voice Recording',
    description: 'High-quality voice capture with noise reduction. Record from any device, anywhere.',
    accent: 'Record naturally',
  },
  {
    title: 'AI Generation',
    description: 'Advanced language models transform your words into professional proposal copy.',
    accent: 'Smart formatting',
  },
  {
    title: 'PDF Export',
    description: 'Beautiful, branded PDF documents ready to send to clients in one click.',
    accent: 'Instant download',
  },
]

export default function Features() {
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
      id="features"
      ref={sectionRef}
      className="relative py-32 bg-secondary"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <span className="reveal text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
              Core Features
            </span>
            <h2 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight delay-100">
              Everything you need,<br />
              <span className="text-gradient">nothing you don't</span>
            </h2>
          </div>
          <p className="reveal text-text-secondary text-lg lg:text-xl leading-relaxed lg:pt-16 delay-200">
            We've stripped away the complexity. No bloated features, no steep learning curve.
            Just speak, generate, and send professional proposals.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`reveal group relative delay-${(index + 3) * 100}`}
            >
              <div className="card-hover h-full p-8 lg:p-10 rounded-2xl bg-primary/50 border border-white/5">
                {/* Accent tag */}
                <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase text-accent bg-accent/10 rounded-full mb-6">
                  {feature.accent}
                </span>

                <h3 className="font-display text-2xl lg:text-3xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover line */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
