"use client"

import React from "react"

import { useEffect, useRef, useState } from "react"

const commands = [
  { cmd: "help", desc: "Display available commands" },
  { cmd: "email", desc: "Send transmission to operator" },
  { cmd: "linkedin", desc: "Access professional network" },
  { cmd: "portfolio", desc: "View live deployments" },
  { cmd: "status", desc: "Check availability status" },
  { cmd: "clear", desc: "Clear terminal" },
]

export default function ContactSection() {
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<Array<{ type: 'input' | 'output' | 'error', content: string }>>([
    { type: 'output', content: 'ZAIN://CONTACT_TERMINAL v2.0' },
    { type: 'output', content: '========================================' },
    { type: 'output', content: 'Type "help" for available commands.' },
    { type: 'output', content: '' },
  ])
  const [isVisible, setIsVisible] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    
    setHistory(prev => [...prev, { type: 'input', content: `> ${cmd}` }])

    switch (trimmedCmd) {
      case 'help':
        setHistory(prev => [
          ...prev,
          { type: 'output', content: '' },
          { type: 'output', content: 'AVAILABLE COMMANDS:' },
          { type: 'output', content: '-------------------' },
          ...commands.map(c => ({ type: 'output' as const, content: `  ${c.cmd.padEnd(12)} - ${c.desc}` })),
          { type: 'output', content: '' },
        ])
        break
      case 'email':
        setHistory(prev => [
          ...prev,
          { type: 'output', content: '' },
          { type: 'output', content: 'INITIATING TRANSMISSION...' },
          { type: 'output', content: 'TARGET: zainalik1718@gmail.com' },
          { type: 'output', content: '' },
        ])
        setTimeout(() => {
          window.location.href = 'mailto:zainalik1718@gmail.com'
        }, 500)
        break
      case 'linkedin':
        setHistory(prev => [
          ...prev,
          { type: 'output', content: '' },
          { type: 'output', content: 'CONNECTING TO PROFESSIONAL NETWORK...' },
          { type: 'output', content: '' },
        ])
        setTimeout(() => {
          window.open('https://www.linkedin.com/in/zain-ali-khan-696008257/', '_blank')
        }, 500)
        break
      case 'portfolio':
        setHistory(prev => [
          ...prev,
          { type: 'output', content: '' },
          { type: 'output', content: 'ACCESSING DEPLOYMENT ARCHIVE...' },
          { type: 'output', content: '' },
        ])
        setTimeout(() => {
          window.open('https://portfolio-zainalikhan.vercel.app/', '_blank')
        }, 500)
        break
      case 'status':
        setHistory(prev => [
          ...prev,
          { type: 'output', content: '' },
          { type: 'output', content: '╔══════════════════════════════════════╗' },
          { type: 'output', content: '║          OPERATOR STATUS             ║' },
          { type: 'output', content: '╠══════════════════════════════════════╣' },
          { type: 'output', content: '║  AVAILABILITY: IMMEDIATE             ║' },
          { type: 'output', content: '║  MODE: REMOTE / HYBRID / ON-SITE     ║' },
          { type: 'output', content: '║  RESPONSE TIME: < 24 HOURS           ║' },
          { type: 'output', content: '║  STATUS: ACTIVELY SEEKING            ║' },
          { type: 'output', content: '╚══════════════════════════════════════╝' },
          { type: 'output', content: '' },
        ])
        break
      case 'clear':
        setHistory([
          { type: 'output', content: 'ZAIN://CONTACT_TERMINAL v2.0' },
          { type: 'output', content: '========================================' },
          { type: 'output', content: '' },
        ])
        break
      default:
        if (trimmedCmd) {
          setHistory(prev => [
            ...prev,
            { type: 'error', content: `ERROR: Command "${trimmedCmd}" not recognized.` },
            { type: 'output', content: 'Type "help" for available commands.' },
            { type: 'output', content: '' },
          ])
        }
    }

    setInput("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input)
    }
  }

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="relative py-32 overflow-hidden bg-[#050505]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff0a3c]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00f0ff]/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="w-8 h-[2px] bg-[#ff0a3c]" />
            <span className="font-mono text-xs text-[#ff0a3c] tracking-widest">COMMUNICATION HUB</span>
            <div className="w-8 h-[2px] bg-[#ff0a3c]" />
          </div>
          <h2 
            className="text-4xl md:text-6xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            INIT <span className="text-gradient-rog">CONTACT</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Left: Terminal */}
          <div 
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            onClick={() => inputRef.current?.focus()}
          >
            <div className="relative bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden cursor-text">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-[#1f1f1f]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff0a3c]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffaa00]" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="font-mono text-xs text-[#888]">contact_terminal.sys</span>
              </div>

              {/* Terminal content */}
              <div 
                ref={terminalRef}
                className="p-4 font-mono text-sm h-80 overflow-y-auto"
              >
                {history.map((line, i) => (
                  <div 
                    key={i}
                    className={`${
                      line.type === 'input' ? 'text-[#00f0ff]' : 
                      line.type === 'error' ? 'text-[#ff0a3c]' : 
                      'text-[#888]'
                    }`}
                  >
                    {line.content || '\u00A0'}
                  </div>
                ))}
                
                {/* Input line */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[#ff0a3c]">{'>'}</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-[#00f0ff] font-mono"
                    spellCheck={false}
                    autoComplete="off"
                  />
                  <span className="animate-pulse text-[#ff0a3c]">▮</span>
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-[#ff0a3c]/20" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-[#00f0ff]/20" />
            </div>
          </div>

          {/* Right: Quick actions */}
          <div 
            className={`space-y-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="font-mono text-xs text-[#888] mb-6">
              <span className="text-[#ff0a3c]">[QUICK_ACTIONS]</span> // Direct access channels
            </div>

            {/* Email */}
            <a 
              href="mailto:zainalik1718@gmail.com"
              className="group flex items-center gap-4 p-4 bg-[#0a0a0a] border border-[#1f1f1f] hover:border-[#ff0a3c]/50 transition-all"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#050505] border border-[#1f1f1f] group-hover:border-[#ff0a3c]/50 transition-colors">
                <svg className="w-5 h-5 text-[#ff0a3c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-mono text-xs text-[#888] mb-1">EMAIL_CHANNEL</div>
                <div className="font-mono text-sm text-white group-hover:text-[#ff0a3c] transition-colors">
                  zainalik1718@gmail.com
                </div>
              </div>
              <svg className="w-5 h-5 text-[#888] group-hover:text-[#ff0a3c] group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/zain-ali-khan-696008257/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 bg-[#0a0a0a] border border-[#1f1f1f] hover:border-[#00f0ff]/50 transition-all"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#050505] border border-[#1f1f1f] group-hover:border-[#00f0ff]/50 transition-colors">
                <svg className="w-5 h-5 text-[#00f0ff]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-mono text-xs text-[#888] mb-1">LINKEDIN_NETWORK</div>
                <div className="font-mono text-sm text-white group-hover:text-[#00f0ff] transition-colors">
                  /in/zain-ali-khan
                </div>
              </div>
              <svg className="w-5 h-5 text-[#888] group-hover:text-[#00f0ff] group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 p-4 bg-[#0a0a0a] border border-[#1f1f1f]">
              <div className="w-12 h-12 flex items-center justify-center bg-[#050505] border border-[#1f1f1f]">
                <svg className="w-5 h-5 text-[#ffaa00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-mono text-xs text-[#888] mb-1">BASE_LOCATION</div>
                <div className="font-mono text-sm text-white">
                  Islamabad, Pakistan
                </div>
              </div>
            </div>

            {/* Availability status */}
            <div className="p-4 bg-gradient-to-r from-[#ff0a3c]/10 to-transparent border border-[#ff0a3c]/30">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="font-mono text-sm text-white">AVAILABLE FOR OPPORTUNITIES</span>
              </div>
              <p className="mt-2 font-mono text-xs text-[#888]">
                Open to Remote / Hybrid / On-site positions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
