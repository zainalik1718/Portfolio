"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 bg-[#030303] border-t border-[#1f1f1f]">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      
      <div className="relative container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center border border-[#ff0a3c]/50">
              <span 
                className="text-sm font-bold text-[#ff0a3c]"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                Z
              </span>
            </div>
            <div>
              <div 
                className="text-xs font-bold text-white"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                ZAIN ALI KHAN
              </div>
              <div className="font-mono text-[10px] text-[#888]">SOFTWARE ENGINEER</div>
            </div>
          </div>

          {/* Center text */}
          <div className="font-mono text-xs text-[#888] text-center">
            <span className="text-[#ff0a3c]">{'<'}</span>
            ENGINEERED WITH PRECISION
            <span className="text-[#ff0a3c]">{' />'}</span>
          </div>

          {/* Copyright */}
          <div className="font-mono text-xs text-[#888]">
            <span className="text-[#00f0ff]">©</span> {currentYear} 
            <span className="text-[#888]"> // </span>
            <span className="text-white">ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>

        {/* Decorative line */}
        <div className="mt-8 flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#ff0a3c]/30 to-transparent" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] text-green-500">SYSTEM_ACTIVE</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#00f0ff]/30 to-transparent" />
        </div>
      </div>
    </footer>
  )
}
