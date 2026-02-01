"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"

const bootMessages = [
  "INITIALIZING SYSTEM...",
  "LOADING NEURAL INTERFACE...",
  "AUTHENTICATING USER...",
  "ESTABLISHING SECURE CONNECTION...",
  "SYSTEM READY."
]

export default function HeroSection() {
  const [bootPhase, setBootPhase] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [glitchActive, setGlitchActive] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bootSequence = async () => {
      for (let i = 0; i < bootMessages.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 300))
        setBootPhase(i + 1)
      }
      await new Promise(resolve => setTimeout(resolve, 500))
      setShowContent(true)
    }
    bootSequence()
  }, [])

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true)
      setTimeout(() => setGlitchActive(false), 200)
    }, 5000)
    return () => clearInterval(glitchInterval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 50,
          y: (e.clientY - rect.top - rect.height / 2) / 50
        })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section 
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Animated diagonal lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] w-full bg-gradient-to-r from-transparent via-[#ff0a3c]/30 to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              transform: `rotate(-15deg) translateX(${Math.sin(Date.now() / 1000 + i) * 10}px)`,
              animation: `cyber-line ${3 + i}s linear infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>

      {/* Scanlines overlay */}
      <div className="absolute inset-0 animate-scanlines opacity-20 pointer-events-none" />

      {/* Boot sequence */}
      {!showContent && (
        <div className="absolute inset-0 bg-[#050505] z-50 flex items-center justify-center">
          <div className="font-mono text-sm text-[#ff0a3c] max-w-md w-full px-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-[#ff0a3c] animate-pulse" />
              <span className="text-[#00f0ff]">ZAIN://SYSTEM_BOOT</span>
            </div>
            {bootMessages.slice(0, bootPhase).map((msg, i) => (
              <div 
                key={i} 
                className="mb-2 flex items-center gap-2"
                style={{ animation: 'boot-sequence 0.3s ease-out forwards' }}
              >
                <span className="text-[#00f0ff]">[{String(i + 1).padStart(2, '0')}]</span>
                <span className={i === bootPhase - 1 ? 'text-[#ff0a3c]' : 'text-[#888]'}>
                  {msg}
                </span>
                {i < bootPhase - 1 && <span className="text-green-500 ml-auto">✓</span>}
                {i === bootPhase - 1 && <span className="animate-pulse ml-auto">▮</span>}
              </div>
            ))}
            <div className="mt-6 h-1 bg-[#1a1a1a] overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#ff0a3c] to-[#00f0ff] transition-all duration-300"
                style={{ width: `${(bootPhase / bootMessages.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div 
        className={`relative z-10 container mx-auto px-6 transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="space-y-8">
            {/* Status indicator */}
            <div className="flex items-center gap-3 font-mono text-xs">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0a] border border-[#ff0a3c]/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-500">ONLINE</span>
              </div>
              <div className="px-3 py-1.5 bg-[#0a0a0a] border border-[#1f1f1f]">
                <span className="text-[#888]">LOCATION: </span>
                <span className="text-[#00f0ff]">ISLAMABAD, PK</span>
              </div>
            </div>

            {/* Name with glitch effect */}
            <div className="relative">
              <h1 
                className={`text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter ${glitchActive ? 'animate-glitch' : ''}`}
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                <span className="text-white">ZAIN</span>
                <br />
                <span className="text-gradient-rog">ALI KHAN</span>
              </h1>
              {glitchActive && (
                <>
                  <h1 
                    className="absolute top-0 left-0 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-[#00f0ff] opacity-80"
                    style={{ 
                      fontFamily: 'var(--font-orbitron)',
                      clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
                      transform: 'translateX(-2px)'
                    }}
                  >
                    <span>ZAIN</span>
                    <br />
                    <span>ALI KHAN</span>
                  </h1>
                  <h1 
                    className="absolute top-0 left-0 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-[#ff0a3c] opacity-80"
                    style={{ 
                      fontFamily: 'var(--font-orbitron)',
                      clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
                      transform: 'translateX(2px)'
                    }}
                  >
                    <span>ZAIN</span>
                    <br />
                    <span>ALI KHAN</span>
                  </h1>
                </>
              )}
            </div>

            {/* Title */}
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ff0a3c] to-transparent" />
              <p className="text-lg md:text-xl text-[#888] font-mono pl-4">
                <span className="text-[#ff0a3c]">{'>'}</span> SOFTWARE ENGINEER
                <br />
                <span className="text-[#ff0a3c]">{'>'}</span> FULL-STACK DEVELOPER
                <br />
                <span className="text-[#ff0a3c]">{'>'}</span> DEVOPS ENTHUSIAST
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "3+", label: "YEARS EXP" },
                { value: "15+", label: "PROJECTS" },
                { value: "92%", label: "AI ACCURACY" }
              ].map((stat, i) => (
                <div 
                  key={i}
                  className="relative p-4 bg-[#0a0a0a] border border-[#1f1f1f] clip-corner-br group hover:border-[#ff0a3c]/50 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#ff0a3c]/30 group-hover:border-[#ff0a3c] transition-colors" />
                  <div className="text-2xl md:text-3xl font-bold text-[#ff0a3c]" style={{ fontFamily: 'var(--font-orbitron)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#888] font-mono mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects"
                className="group relative px-8 py-4 bg-[#ff0a3c] text-white font-bold uppercase tracking-wider overflow-hidden clip-diagonal transition-all hover:shadow-[0_0_30px_rgba(255,10,60,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  VIEW MISSIONS
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>
              <a 
                href="#contact"
                className="group relative px-8 py-4 bg-transparent border-2 border-[#00f0ff] text-[#00f0ff] font-bold uppercase tracking-wider overflow-hidden clip-diagonal transition-all hover:bg-[#00f0ff]/10 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  INIT CONTACT
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Right: Profile image with futuristic frame */}
          <div className="relative flex items-center justify-center">
            {/* Outer rotating hexagon */}
            <div 
              className="absolute w-[400px] h-[400px] md:w-[500px] md:h-[500px] border border-[#ff0a3c]/20 animate-float"
              style={{ 
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
              }}
            />
            
            {/* Inner frame */}
            <div 
              className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] border-2 border-[#00f0ff]/30"
              style={{ 
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                transform: `translate(${-mousePosition.x * 0.5}px, ${-mousePosition.y * 0.5}px)`
              }}
            />

            {/* Profile image container */}
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff0a3c]/20 via-transparent to-[#00f0ff]/20 blur-3xl" />
              
              {/* Image frame */}
              <div 
                className="relative w-full h-full overflow-hidden border-2 border-[#ff0a3c]/50 animate-pulse-glow"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
              >
                <div className="absolute inset-0 top-[15%]">
                  <Image
                    src="/images/profile.png"
                    alt="Zain Ali Khan"
                    fill
                    className={`object-cover object-top scale-125 ${glitchActive ? 'animate-glitch' : ''}`}
                    priority
                  />
                </div>
                
                {/* Scanline effect over image */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff0a3c]/5 to-transparent animate-scanlines" />
                
                {/* HUD overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Corner brackets */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#00f0ff]" />
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#00f0ff]" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#00f0ff]" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#00f0ff]" />
                  
                  {/* Status text */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#00f0ff] bg-[#050505]/80 px-2 py-1">
                    IDENTITY_VERIFIED
                  </div>
                </div>
              </div>

              {/* Floating data points */}
              <div className="absolute -right-4 top-1/4 font-mono text-[10px] text-[#ff0a3c] bg-[#050505]/90 px-2 py-1 border border-[#ff0a3c]/30">
                LVL: SENIOR
              </div>
              <div className="absolute -left-4 top-1/2 font-mono text-[10px] text-[#00f0ff] bg-[#050505]/90 px-2 py-1 border border-[#00f0ff]/30">
                STATUS: ACTIVE
              </div>
              <div className="absolute -right-8 bottom-1/4 font-mono text-[10px] text-[#888] bg-[#050505]/90 px-2 py-1 border border-[#1f1f1f]">
                XP: 15000+
              </div>
            </div>
          </div>
        </div>
      </div>

      </section>
  )
}
