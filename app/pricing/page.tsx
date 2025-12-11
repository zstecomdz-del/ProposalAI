'use client'

import { useEffect, useRef, useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const plans = [
  {
    name: 'Free',
    price: '0',
    period: 'forever',
    description: 'Perfect for trying out ProposalAI',
    features: [
      '5 proposals per month',
      'Basic voice recording',
      'Standard PDF export',
      'Email support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Starter',
    price: '9',
    period: '/month',
    description: 'For freelancers and solopreneurs',
    features: [
      '25 proposals per month',
      'HD voice recording',
      'Branded PDF exports',
      'Priority email support',
      'Proposal templates',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: '/month',
    description: 'For growing teams and agencies',
    features: [
      'Unlimited proposals',
      'Advanced AI formatting',
      'Custom branding',
      'Priority support',
      'Analytics dashboard',
      'Team collaboration',
      'API access',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations',
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
      'On-premise deployment',
      'Advanced security',
      'Training & onboarding',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function PricingPage() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isAnnual, setIsAnnual] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const getPrice = (price: string) => {
    if (price === '0' || price === 'Custom') return price
    const numPrice = parseInt(price)
    if (isAnnual) {
      return Math.floor(numPrice * 0.8)
    }
    return price
  }

  return (
    <main className="relative min-h-screen bg-primary">
      <Navbar />

      <section ref={sectionRef} className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="reveal text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
              Pricing
            </span>
            <h1 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 delay-100">
              Simple, transparent<br />
              <span className="text-gradient">pricing</span>
            </h1>
            <p className="reveal text-text-secondary text-lg lg:text-xl max-w-2xl mx-auto delay-200">
              Start free, upgrade when you need more. No hidden fees, cancel anytime.
            </p>

            {/* Billing toggle */}
            <div className="reveal flex items-center justify-center gap-4 mt-10 delay-300">
              <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-white' : 'text-text-muted'}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                  isAnnual ? 'bg-accent' : 'bg-white/10'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                    isAnnual ? 'translate-x-8' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm font-medium transition-colors ${isAnnual ? 'text-white' : 'text-text-muted'}`}>
                Annual
                <span className="ml-2 text-accent">-20%</span>
              </span>
            </div>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`reveal relative rounded-2xl transition-all duration-500 delay-${(index + 3) * 100} ${
                  plan.popular
                    ? 'bg-gradient-to-b from-accent/20 to-accent/5 border-2 border-accent lg:scale-105 lg:-my-4'
                    : 'bg-secondary/50 border border-white/5 hover:border-white/10'
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 text-xs font-bold tracking-wider uppercase bg-accent text-white rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-6 lg:p-8">
                  {/* Plan name */}
                  <h3 className="font-display text-xl font-bold mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-text-muted text-sm mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-1">
                      {plan.price !== 'Custom' && (
                        <span className="text-text-muted text-2xl">$</span>
                      )}
                      <span className={`font-display font-bold ${plan.price === 'Custom' ? 'text-3xl' : 'text-5xl'} ${plan.popular ? 'text-gradient' : ''}`}>
                        {getPrice(plan.price)}
                      </span>
                      {plan.period && (
                        <span className="text-text-muted text-lg">{plan.period}</span>
                      )}
                    </div>
                    {isAnnual && plan.price !== '0' && plan.price !== 'Custom' && (
                      <p className="text-text-muted text-sm mt-1">
                        Billed annually
                      </p>
                    )}
                  </div>

                  {/* CTA button */}
                  <button
                    className={`w-full py-3.5 rounded-full font-semibold transition-all duration-300 mb-8 ${
                      plan.popular
                        ? 'btn-glow bg-accent hover:bg-accent-hover text-white'
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {plan.cta}
                  </button>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <span className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="w-2 h-2 bg-accent rounded-full" />
                        </span>
                        <span className="text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ teaser */}
          <div className="reveal text-center mt-20 delay-500">
            <p className="text-text-secondary">
              Have questions?{' '}
              <a href="#" className="text-accent hover:text-accent-hover transition-colors underline underline-offset-4">
                Check our FAQ
              </a>{' '}
              or{' '}
              <a href="#" className="text-accent hover:text-accent-hover transition-colors underline underline-offset-4">
                contact support
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
