"use client"

import { useEffect, useRef, useState } from "react"

const logs = [
  {
    timestamp: "2025.07 - PRESENT",
    type: "DEPLOYMENT",
    location: "SPS_INC_USA",
    position: "SQA & Backend Development Intern",
    company: "Software Productivity Strategists, Inc.",
    status: "ACTIVE",
    entries: [
      { code: "TEST", message: "Developing 50+ comprehensive test cases using JUnit & JMeter" },
      { code: "PERF", message: "Reduced production bugs by 30% through systematic testing" },
      { code: "API", message: "Contributing to enterprise backend handling 10K+ daily requests" },
      { code: "CICD", message: "Architecting automated CI/CD pipelines via Jenkins & GitHub Actions" },
      { code: "CONT", message: "Managing containerized microservices with Docker" },
      { code: "AGILE", message: "Collaborating in daily standups and sprint planning" },
      { code: "DOCS", message: "Maintaining technical documentation in Jira" },
    ],
    achievement: "Optimized test automation framework - 35% faster regression cycles"
  },
]

const education = {
  timestamp: "2022 - 2026",
  type: "TRAINING",
  location: "FAST_NUCES_ISB",
  degree: "BS Software Engineering",
  institution: "NUCES FAST | Islamabad, Pakistan",
  status: "IN_PROGRESS",
  modules: [
    "Data Structures & Algorithms",
    "Software Engineering",
    "Database Systems",
    "Operating Systems",
    "Computer Networks",
    "Artificial Intelligence",
    "Human-Computer Interaction",
    "Software Quality Assurance"
  ]
}

const certifications = [
  { year: "2024", name: "Mastering Data Structures & Algorithms (C/C++)", issuer: "Udemy" },
  { year: "2024", name: "Generative AI: Introduction and Applications", issuer: "DeepLearning.AI" },
  { year: "2024", name: "High-Fidelity Designs & Prototypes in Figma", issuer: "Google/Coursera" },
  { year: "2024", name: "UX Research & Test Early Concepts", issuer: "Google/Coursera" },
  { year: "2023", name: "Dive into the Essence of C#", issuer: "Udemy" },
]

export default function ExperienceSection() {
  const [activeLog, setActiveLog] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [typedLines, setTypedLines] = useState<number>(0)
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
    if (isVisible) {
      const interval = setInterval(() => {
        setTypedLines(prev => {
          if (prev < logs[0].entries.length) return prev + 1
          clearInterval(interval)
          return prev
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [isVisible])

  return (
    <section 
      ref={sectionRef}
      id="experience"
      className="relative py-32 overflow-hidden bg-[#030303]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-carbon opacity-30" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      <div className="relative container mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-[#00f0ff]" />
            <span className="font-mono text-xs text-[#00f0ff] tracking-widest">SYSTEM LOGS</span>
          </div>
          <h2 
            className="text-4xl md:text-6xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            DEPLOYMENT <span className="text-gradient-cyan">HISTORY</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Experience console */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden">
              {/* Console header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-[#1f1f1f]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff0a3c] animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-[#ffaa00]" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="font-mono text-xs text-[#888]">deployment_log.sys</span>
              </div>

              {/* Console content */}
              <div className="p-6 font-mono text-sm max-h-[600px] overflow-y-auto">
                {logs.map((log, logIndex) => (
                  <div key={logIndex} className="mb-6">
                    {/* Log header */}
                    <div className="flex items-center gap-2 mb-4 text-[#888]">
                      <span className="text-[#ffaa00]">[{log.timestamp}]</span>
                      <span className="text-[#00f0ff]">{log.type}</span>
                      <span className="text-[#888]">@</span>
                      <span className="text-[#ff0a3c]">{log.location}</span>
                    </div>

                    {/* Position info */}
                    <div className="mb-4 pl-4 border-l-2 border-[#ff0a3c]/30">
                      <div className="text-white text-lg mb-1">{log.position}</div>
                      <div className="text-[#888] text-xs">{log.company}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-green-500 text-xs">{log.status}</span>
                      </div>
                    </div>

                    {/* Log entries */}
                    <div className="space-y-2">
                      {log.entries.slice(0, typedLines).map((entry, i) => (
                        <div 
                          key={i}
                          className="flex items-start gap-2 opacity-0 animate-[boot-sequence_0.3s_ease-out_forwards]"
                          style={{ animationDelay: `${i * 100}ms` }}
                        >
                          <span className="text-[#ff0a3c]">[{entry.code}]</span>
                          <span className="text-[#888]">{entry.message}</span>
                        </div>
                      ))}
                      {typedLines < log.entries.length && (
                        <span className="text-[#ff0a3c] animate-pulse">▮</span>
                      )}
                    </div>

                    {/* Achievement */}
                    {typedLines >= log.entries.length && (
                      <div className="mt-6 p-4 bg-[#050505] border-l-2 border-[#ffaa00] animate-[boot-sequence_0.5s_ease-out_forwards]">
                        <div className="text-[10px] text-[#ffaa00] mb-1">KEY_ACHIEVEMENT</div>
                        <div className="text-[#888]">{log.achievement}</div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Cursor */}
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-[#00f0ff]">zain@career</span>
                  <span className="text-[#888]">:~$</span>
                  <span className="animate-pulse text-[#ff0a3c]">▮</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Education & Certifications */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {/* Education */}
            <div className="bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-[#1f1f1f]">
                <span className="font-mono text-xs text-[#00f0ff]">TRAINING_PROTOCOL</span>
                <span className="font-mono text-xs text-[#888]">{education.timestamp}</span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 
                      className="text-xl font-bold text-white mb-1"
                      style={{ fontFamily: 'var(--font-orbitron)' }}
                    >
                      {education.degree}
                    </h3>
                    <p className="font-mono text-sm text-[#888]">{education.institution}</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-[#050505] border border-[#ffaa00]/30">
                    <div className="w-2 h-2 bg-[#ffaa00] rounded-full animate-pulse" />
                    <span className="font-mono text-xs text-[#ffaa00]">{education.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {education.modules.map((module, i) => (
                    <div 
                      key={i}
                      className="px-3 py-2 bg-[#050505] border border-[#1f1f1f] font-mono text-xs text-[#888] hover:border-[#00f0ff]/30 hover:text-[#00f0ff] transition-all cursor-default"
                    >
                      {module}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden">
              <div className="px-4 py-3 bg-[#141414] border-b border-[#1f1f1f]">
                <span className="font-mono text-xs text-[#ff0a3c]">CERTIFIED_PROTOCOLS</span>
              </div>

              <div className="p-6 space-y-3">
                {certifications.map((cert, i) => (
                  <div 
                    key={i}
                    className="group flex items-start gap-4 p-3 bg-[#050505] border border-[#1f1f1f] hover:border-[#ff0a3c]/30 transition-all"
                    onMouseEnter={() => setActiveLog(i)}
                    onMouseLeave={() => setActiveLog(null)}
                  >
                    <div className="flex-shrink-0 px-2 py-1 bg-[#0a0a0a] border border-[#1f1f1f]">
                      <span className="font-mono text-xs text-[#ff0a3c]">{cert.year}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-mono text-sm text-white truncate group-hover:text-[#ff0a3c] transition-colors">
                        {cert.name}
                      </div>
                      <div className="font-mono text-xs text-[#888]">{cert.issuer}</div>
                    </div>
                    <div className={`w-6 h-6 flex items-center justify-center border transition-all ${activeLog === i ? 'border-green-500 bg-green-500/10' : 'border-[#1f1f1f]'}`}>
                      <span className={`text-xs ${activeLog === i ? 'text-green-500' : 'text-[#888]'}`}>✓</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
