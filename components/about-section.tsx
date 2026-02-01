"use client"

import { useEffect, useRef, useState } from "react"

const coreModules = [
  { id: "DEV", name: "DEVELOPMENT", desc: "Full-Stack Development • RESTful API Design • Microservices Architecture", power: 95 },
  { id: "OPS", name: "DEVOPS", desc: "Docker • Kubernetes • CI/CD Pipelines • Cloud Infrastructure", power: 88 },
  { id: "QA", name: "QUALITY", desc: "Test Automation • JUnit • SonarQube • TDD Methodologies", power: 85 },
  { id: "UX", name: "DESIGN", desc: "UI/UX Design • Figma • Prototyping • User Research", power: 82 },
]

export default function AboutSection() {
  const [activeModule, setActiveModule] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative py-32 overflow-hidden bg-[#050505]"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ff0a3c]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00f0ff]/50 to-transparent" />

      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-[#ff0a3c]" />
            <span className="font-mono text-xs text-[#ff0a3c] tracking-widest">SYSTEM PROFILE</span>
          </div>
          <h2 
            className="text-4xl md:text-6xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            OPERATOR <span className="text-gradient-rog">DATA</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Summary terminal */}
          <div 
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="relative bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#141414] border-b border-[#1f1f1f]">
                <div className="w-3 h-3 rounded-full bg-[#ff0a3c]" />
                <div className="w-3 h-3 rounded-full bg-[#ffaa00]" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 font-mono text-xs text-[#888]">profile_summary.sys</span>
              </div>

              {/* Terminal content */}
              <div className="p-6 font-mono text-sm">
                <div className="text-[#00f0ff] mb-4">
                  <span className="text-[#ff0a3c]">root@zain</span>
                  <span className="text-[#888]">:</span>
                  <span className="text-[#00f0ff]">~</span>
                  <span className="text-[#888]">$ </span>
                  <span className="text-white">cat profile.md</span>
                </div>

                <div className="space-y-4 text-[#888] leading-relaxed">
                  <p>
                    <span className="text-[#ff0a3c]">{'>'}</span> Results-driven Software Engineering student with 
                    <span className="text-[#00f0ff]"> 3+ years of hands-on experience</span> in full-stack development, 
                    DevOps automation, and quality assurance.
                  </p>
                  <p>
                    <span className="text-[#ff0a3c]">{'>'}</span> Currently deployed at 
                    <span className="text-[#ff0a3c]"> Software Productivity Strategists (US-based)</span>, 
                    contributing to enterprise-level backend systems and CI/CD pipelines.
                  </p>
                  <p>
                    <span className="text-[#ff0a3c]">{'>'}</span> Proven track record of delivering 
                    <span className="text-[#00f0ff]"> 15+ production-ready projects</span> using modern tech stacks 
                    including React, Node.js, Docker, and Kubernetes.
                  </p>
                  <p>
                    <span className="text-[#ff0a3c]">{'>'}</span> Passionate about building scalable solutions, 
                    automating workflows, and creating exceptional user experiences.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1f1f1f]">
                  <div className="flex items-center gap-2 text-green-500">
                    <span className="animate-pulse">▮</span>
                    <span>PROFILE_LOADED_SUCCESSFULLY</span>
                  </div>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 border-r-2 border-t-2 border-[#ff0a3c]/20" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-l-2 border-b-2 border-[#00f0ff]/20" />
            </div>
          </div>

          {/* Right: Core modules */}
          <div 
            className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="font-mono text-xs text-[#888] mb-8">
              <span className="text-[#ff0a3c]">[CORE_MODULES]</span> // HOVER TO ANALYZE
            </div>

            {coreModules.map((module, index) => (
              <div
                key={module.id}
                className={`relative group cursor-pointer transition-all duration-500 ${activeModule === module.id ? 'scale-[1.02]' : ''}`}
                onMouseEnter={() => setActiveModule(module.id)}
                onMouseLeave={() => setActiveModule(null)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`relative p-6 bg-[#0a0a0a] border transition-all duration-300 ${activeModule === module.id ? 'border-[#ff0a3c]/50 shadow-[0_0_30px_rgba(255,10,60,0.1)]' : 'border-[#1f1f1f]'}`}>
                  {/* Module ID badge */}
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-[#050505] border border-[#1f1f1f]">
                    <span className="font-mono text-xs text-[#ff0a3c]">{module.id}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 
                        className="text-lg font-bold text-white mb-2"
                        style={{ fontFamily: 'var(--font-orbitron)' }}
                      >
                        {module.name}
                      </h3>
                      <p className="font-mono text-xs text-[#888]">{module.desc}</p>
                    </div>

                    {/* Power level indicator */}
                    <div className="text-right">
                      <div 
                        className="text-2xl font-bold text-[#ff0a3c]"
                        style={{ fontFamily: 'var(--font-orbitron)' }}
                      >
                        {module.power}%
                      </div>
                      <div className="font-mono text-[10px] text-[#888]">PWR_LVL</div>
                    </div>
                  </div>

                  {/* Power bar */}
                  <div className="mt-4 h-1 bg-[#1a1a1a] overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#ff0a3c] to-[#ff0a3c]/50 transition-all duration-1000"
                      style={{ 
                        width: isVisible ? `${module.power}%` : '0%',
                        transitionDelay: `${index * 200}ms`
                      }}
                    />
                  </div>

                  {/* Hover effect line */}
                  <div className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#ff0a3c] to-[#00f0ff] transition-all duration-500 ${activeModule === module.id ? 'w-full' : 'w-0'}`} />
                </div>
              </div>
            ))}

            {/* Additional stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: "LANGUAGES", value: "ENG / URDU" },
                { label: "AVAILABILITY", value: "IMMEDIATE" }
              ].map((stat, i) => (
                <div key={i} className="p-4 bg-[#0a0a0a] border border-[#1f1f1f]">
                  <div className="font-mono text-[10px] text-[#888] mb-1">{stat.label}</div>
                  <div className="font-mono text-sm text-[#00f0ff]">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
