'use client'

import { useEffect, useRef, useState } from 'react'

export default function Hero() {
  const waveformRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioProgress, setAudioProgress] = useState(0)

  useEffect(() => {
    const bars = waveformRef.current?.querySelectorAll('.waveform-bar')
    if (!bars) return

    const animateBars = () => {
      bars.forEach((bar, index) => {
        const element = bar as HTMLElement
        const height = isPlaying ? Math.random() * 80 + 20 : Math.random() * 40 + 10
        element.style.height = `${height}px`
        element.style.transition = `height ${0.15 + Math.random() * 0.1}s ease`
      })
    }

    const interval = setInterval(animateBars, isPlaying ? 100 : 200)
    return () => clearInterval(interval)
  }, [isPlaying])

  const toggleAudio = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleTimeUpdate = () => {
    if (!audioRef.current) return
    const progress = (audioRef.current.currentTime / audioRef.current.duration) * 100
    setAudioProgress(progress)
  }

  const handleAudioEnd = () => {
    setIsPlaying(false)
    setAudioProgress(0)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary via-primary to-primary" />

      {/* Subtle radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-up">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-sm text-text-secondary">Now in public beta</span>
        </div>

        {/* Main headline */}
        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-fade-up delay-100">
          <span className="block">Speak It.</span>
          <span className="block text-gradient">Send It.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-up delay-200">
          Transform your voice into polished proposals in seconds.
          No typing. No templates. Just speak.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-fade-up delay-300">
          <button className="btn-glow bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full text-lg font-semibold tracking-wide transition-all duration-300 animate-glow">
            Try Free
          </button>
          <button className="group px-8 py-4 rounded-full text-lg font-medium text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300">
            Watch Demo
          </button>
        </div>

        {/* Audio Player with Waveform */}
        <div className="relative mx-auto max-w-xl animate-fade-up delay-400">
          {/* Hidden audio element */}
          <audio
            ref={audioRef}
            src="/audio/intro.wav"
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleAudioEnd}
            preload="metadata"
          />

          {/* Play button and waveform container */}
          <div className="flex items-center gap-6 justify-center">
            {/* Play/Pause button */}
            <button
              onClick={toggleAudio}
              className={`relative flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                isPlaying
                  ? 'bg-accent shadow-[0_0_40px_rgba(255,102,0,0.5)]'
                  : 'bg-white/10 hover:bg-white/20 hover:shadow-[0_0_30px_rgba(255,102,0,0.3)]'
              }`}
            >
              {isPlaying ? (
                /* Pause bars */
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-6 bg-white rounded-full" />
                  <div className="w-1.5 h-6 bg-white rounded-full" />
                </div>
              ) : (
                /* Play triangle */
                <div
                  className="w-0 h-0 ml-1"
                  style={{
                    borderTop: '10px solid transparent',
                    borderBottom: '10px solid transparent',
                    borderLeft: '16px solid white',
                  }}
                />
              )}
            </button>

            {/* Waveform */}
            <div className="relative flex-1">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary z-10 pointer-events-none" />
              <div
                ref={waveformRef}
                className="flex items-end justify-center gap-1 h-20"
              >
                {Array.from({ length: 40 }).map((_, i) => (
                  <div
                    key={i}
                    className="waveform-bar"
                    style={{
                      height: `${Math.random() * 50 + 15}px`,
                      opacity: isPlaying ? 0.8 + Math.random() * 0.2 : 0.4 + Math.random() * 0.3,
                    }}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-100"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Label */}
          <p className="text-text-muted text-sm mt-6 tracking-widest uppercase">
            {isPlaying ? 'Now Playing: Product Intro' : 'Listen to Our Intro'}
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  )
}
