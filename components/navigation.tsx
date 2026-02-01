"use client"

import { useEffect, useState } from "react"

const navItems = [
  { id: "hero", label: "HOME", code: "01" },
  { id: "about", label: "PROFILE", code: "02" },
  { id: "skills", label: "SKILLS", code: "03" },
  { id: "projects", label: "MISSIONS", code: "04" },
  { id: "experience", label: "HISTORY", code: "05" },
  { id: "contact", label: "CONTACT", code: "06" },
]

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("hero")
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Find active section
      const sections = navItems.map(item => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <>
      {/* Desktop Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-[#1f1f1f]' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-10 h-10 flex items-center justify-center border border-[#ff0a3c]/50 group-hover:border-[#ff0a3c] transition-colors clip-corner-br">
                <span 
                  className="text-lg font-bold text-[#ff0a3c]"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  Z
                </span>
                <div className="absolute inset-0 bg-[#ff0a3c]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="hidden md:block">
                <div 
                  className="text-sm font-bold text-white"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  ZAIN
                </div>
                <div className="font-mono text-[10px] text-[#888]">ENGINEER</div>
              </div>
            </button>

            {/* Desktop nav items */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 group ${
                    activeSection === item.id 
                      ? 'text-[#ff0a3c]' 
                      : 'text-[#888] hover:text-white'
                  }`}
                >
                  <span className={`mr-1 ${activeSection === item.id ? 'text-[#00f0ff]' : 'text-[#1f1f1f] group-hover:text-[#888]'}`}>
                    [{item.code}]
                  </span>
                  {item.label}
                  
                  {/* Active indicator */}
                  {activeSection === item.id && (
                    <div className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#ff0a3c] to-[#00f0ff]" />
                  )}
                </button>
              ))}
            </div>

            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0a] border border-[#1f1f1f]">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] text-green-500">ONLINE</span>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center border border-[#1f1f1f] hover:border-[#ff0a3c]/50 transition-colors"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`w-5 h-0.5 bg-[#ff0a3c] transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`w-5 h-0.5 bg-[#ff0a3c] transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`w-5 h-0.5 bg-[#ff0a3c] transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div 
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-[#050505]/95 backdrop-blur-md"
          onClick={() => setMobileMenuOpen(false)}
        />
        
        {/* Menu content */}
        <div className={`absolute inset-x-4 top-20 bg-[#0a0a0a] border border-[#1f1f1f] transition-all duration-500 ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
          <div className="p-4 border-b border-[#1f1f1f]">
            <span className="font-mono text-xs text-[#ff0a3c]">NAVIGATION_MENU</span>
          </div>
          <div className="p-2">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center gap-4 p-4 transition-all ${
                  activeSection === item.id 
                    ? 'bg-[#ff0a3c]/10 border-l-2 border-[#ff0a3c]' 
                    : 'hover:bg-[#050505]'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className={`font-mono text-xs ${activeSection === item.id ? 'text-[#00f0ff]' : 'text-[#888]'}`}>
                  [{item.code}]
                </span>
                <span className={`font-mono text-sm ${activeSection === item.id ? 'text-[#ff0a3c]' : 'text-white'}`}>
                  {item.label}
                </span>
                {activeSection === item.id && (
                  <div className="ml-auto w-2 h-2 bg-[#ff0a3c] rotate-45" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Side indicators (desktop) */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="group flex items-center gap-2"
            title={item.label}
          >
            <div 
              className={`w-8 h-[2px] transition-all duration-300 ${
                activeSection === item.id 
                  ? 'bg-[#ff0a3c] w-12' 
                  : 'bg-[#1f1f1f] group-hover:bg-[#888]'
              }`}
            />
            <span 
              className={`font-mono text-[10px] transition-all duration-300 ${
                activeSection === item.id 
                  ? 'text-[#ff0a3c] opacity-100' 
                  : 'text-[#888] opacity-0 group-hover:opacity-100'
              }`}
            >
              {item.code}
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
