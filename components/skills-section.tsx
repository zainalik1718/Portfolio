"use client"

import React from "react"

import { useEffect, useRef, useState, useCallback } from "react"

const skillCategories = [
  {
    id: "LANG",
    name: "LANGUAGES",
    color: "#ff0a3c",
    skills: [
      { name: "JavaScript", level: 95, abbr: "JS" },
      { name: "TypeScript", level: 92, abbr: "TS" },
      { name: "Python", level: 85, abbr: "PY" },
      { name: "Java", level: 80, abbr: "JV" },
      { name: "C++", level: 75, abbr: "C++" },
      { name: "SQL", level: 88, abbr: "SQL" },
    ]
  },
  {
    id: "FRONT",
    name: "FRONTEND",
    color: "#00f0ff",
    skills: [
      { name: "React.js", level: 95, abbr: "RCT" },
      { name: "Next.js", level: 90, abbr: "NXT" },
      { name: "Tailwind", level: 92, abbr: "TW" },
      { name: "HTML/CSS", level: 95, abbr: "H5" },
    ]
  },
  {
    id: "BACK",
    name: "BACKEND",
    color: "#ff00ff",
    skills: [
      { name: "Node.js", level: 92, abbr: "NOD" },
      { name: "Express", level: 90, abbr: "EXP" },
      { name: "Spring", level: 78, abbr: "SPR" },
      { name: "REST APIs", level: 95, abbr: "API" },
      { name: "GraphQL", level: 75, abbr: "GQL" },
    ]
  },
  {
    id: "DATA",
    name: "DATABASES",
    color: "#00ff88",
    skills: [
      { name: "MongoDB", level: 90, abbr: "MDB" },
      { name: "PostgreSQL", level: 88, abbr: "PG" },
      { name: "MySQL", level: 85, abbr: "SQL" },
      { name: "SQL Server", level: 80, abbr: "MSS" },
    ]
  },
  {
    id: "DEVOPS",
    name: "DEVOPS & CLOUD",
    color: "#ffaa00",
    skills: [
      { name: "Docker", level: 88, abbr: "DCK" },
      { name: "Kubernetes", level: 82, abbr: "K8S" },
      { name: "Jenkins", level: 85, abbr: "JNK" },
      { name: "GitHub Actions", level: 90, abbr: "GHA" },
      { name: "Linux", level: 85, abbr: "LNX" },
    ]
  },
  {
    id: "TOOLS",
    name: "TOOLS & DESIGN",
    color: "#ff6b8a",
    skills: [
      { name: "Git/GitHub", level: 95, abbr: "GIT" },
      { name: "Figma", level: 85, abbr: "FIG" },
      { name: "Jira", level: 88, abbr: "JRA" },
      { name: "Postman", level: 90, abbr: "PMN" },
    ]
  },
]

// Hexagon SVG component
function Hexagon({ size, className, style }: { size: number; className?: string; style?: React.CSSProperties }) {
  const points = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2
    const x = size / 2 + (size / 2 - 2) * Math.cos(angle)
    const y = size / 2 + (size / 2 - 2) * Math.sin(angle)
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={size} height={size} className={className} style={style}>
      <polygon points={points} fill="none" strokeWidth="1.5" />
    </svg>
  )
}

// Power Core Component - the central radar-like display
function PowerCore({ skills, color, isVisible }: { skills: { name: string; level: number; abbr: string }[]; color: string; isVisible: boolean }) {
  const [rotation, setRotation] = useState(0)
  const [pulsePhase, setPulsePhase] = useState(0)

  useEffect(() => {
    const rotationInterval = setInterval(() => {
      setRotation(prev => (prev + 0.5) % 360)
    }, 50)

    const pulseInterval = setInterval(() => {
      setPulsePhase(prev => (prev + 1) % 100)
    }, 50)

    return () => {
      clearInterval(rotationInterval)
      clearInterval(pulseInterval)
    }
  }, [])

  const centerX = 200
  const centerY = 200
  const maxRadius = 160

  return (
    <div className="relative w-[400px] h-[400px] mx-auto">
      <svg width="400" height="400" className="absolute inset-0">
        {/* Background circles */}
        {[40, 80, 120, 160].map((r, i) => (
          <circle
            key={r}
            cx={centerX}
            cy={centerY}
            r={r}
            fill="none"
            stroke={color}
            strokeOpacity={0.1 + i * 0.05}
            strokeWidth="1"
            strokeDasharray={i % 2 === 0 ? "4 4" : "none"}
          />
        ))}

        {/* Rotating scanner line */}
        <line
          x1={centerX}
          y1={centerY}
          x2={centerX + maxRadius * Math.cos((rotation * Math.PI) / 180)}
          y2={centerY + maxRadius * Math.sin((rotation * Math.PI) / 180)}
          stroke={color}
          strokeWidth="2"
          strokeOpacity="0.6"
        />

        {/* Scanner sweep gradient */}
        <defs>
          <linearGradient id={`sweep-${color}`} gradientTransform={`rotate(${rotation} 0.5 0.5)`}>
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity="0.1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <circle
          cx={centerX}
          cy={centerY}
          r={maxRadius}
          fill={`url(#sweep-${color})`}
          style={{ transform: `rotate(${rotation}deg)`, transformOrigin: 'center' }}
        />

        {/* Skill nodes positioned in a circle */}
        {skills.map((skill, index) => {
          const angle = (2 * Math.PI * index) / skills.length - Math.PI / 2
          const skillRadius = (skill.level / 100) * maxRadius
          const x = centerX + skillRadius * Math.cos(angle)
          const y = centerY + skillRadius * Math.sin(angle)
          const outerX = centerX + maxRadius * Math.cos(angle)
          const outerY = centerY + maxRadius * Math.sin(angle)

          const isPulsing = Math.abs((pulsePhase - index * 15) % 100) < 20

          return (
            <g key={skill.name}>
              {/* Connection line from center to node */}
              <line
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke={color}
                strokeWidth="1"
                strokeOpacity={isVisible ? 0.3 : 0}
                strokeDasharray="4 2"
                style={{
                  transition: 'all 1s ease-out',
                  transitionDelay: `${index * 150}ms`
                }}
              />

              {/* Node glow */}
              <circle
                cx={x}
                cy={y}
                r={isPulsing ? 25 : 20}
                fill={color}
                fillOpacity={isPulsing ? 0.15 : 0.08}
                style={{ transition: 'all 0.3s ease' }}
              />

              {/* Main node */}
              <circle
                cx={x}
                cy={y}
                r={isVisible ? 8 : 0}
                fill="#050505"
                stroke={color}
                strokeWidth="2"
                style={{
                  transition: 'all 0.5s ease-out',
                  transitionDelay: `${index * 150}ms`,
                  filter: `drop-shadow(0 0 ${isPulsing ? 10 : 5}px ${color})`
                }}
              />

              {/* Inner dot */}
              <circle
                cx={x}
                cy={y}
                r={isVisible ? 3 : 0}
                fill={color}
                style={{
                  transition: 'all 0.5s ease-out',
                  transitionDelay: `${index * 150 + 100}ms`
                }}
              />

              {/* Skill abbreviation at edge */}
              <text
                x={outerX + 25 * Math.cos(angle)}
                y={outerY + 25 * Math.sin(angle)}
                fill={color}
                fontSize="10"
                fontFamily="var(--font-orbitron)"
                textAnchor="middle"
                dominantBaseline="middle"
                opacity={isVisible ? 1 : 0}
                style={{
                  transition: 'all 0.5s ease-out',
                  transitionDelay: `${index * 150 + 200}ms`
                }}
              >
                {skill.abbr}
              </text>
            </g>
          )
        })}

        {/* Center core */}
        <circle cx={centerX} cy={centerY} r="20" fill="#050505" stroke={color} strokeWidth="2" />
        <circle cx={centerX} cy={centerY} r="12" fill="none" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
        <circle cx={centerX} cy={centerY} r="5" fill={color}>
          <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}

// Skill Card with hexagonal frame
function SkillNode({ skill, color, index, isVisible, isHovered, onHover }: { 
  skill: { name: string; level: number; abbr: string }
  color: string
  index: number
  isVisible: boolean
  isHovered: boolean
  onHover: (name: string | null) => void
}) {
  // Determine tier based on level
  const getTier = (level: number) => {
    if (level >= 90) return { tier: "S", glow: 3 }
    if (level >= 80) return { tier: "A", glow: 2 }
    if (level >= 70) return { tier: "B", glow: 1 }
    return { tier: "C", glow: 0.5 }
  }

  const { tier, glow } = getTier(skill.level)

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={() => onHover(skill.name)}
      onMouseLeave={() => onHover(null)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
        transition: `all 0.5s ease-out ${index * 100}ms`
      }}
    >
      {/* Hexagonal container */}
      <div 
        className="relative w-28 h-32 flex flex-col items-center justify-center"
        style={{
          filter: isHovered ? `drop-shadow(0 0 ${glow * 10}px ${color})` : `drop-shadow(0 0 ${glow * 3}px ${color}40)`,
          transition: 'filter 0.3s ease'
        }}
      >
        {/* Hexagon background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Hexagon 
            size={100} 
            className="transition-all duration-300"
            style={{ 
              stroke: isHovered ? color : `${color}60`,
              filter: isHovered ? `drop-shadow(0 0 5px ${color})` : 'none'
            }} 
          />
        </div>

        {/* Inner hexagon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Hexagon 
            size={85} 
            className="transition-all duration-300"
            style={{ 
              stroke: `${color}30`,
              strokeDasharray: '4 4'
            }} 
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-1">
          {/* Tier badge */}
          <span 
            className="text-xs font-bold px-2 py-0.5 rounded font-mono"
            style={{ 
              backgroundColor: `${color}20`,
              color: color,
              fontFamily: 'var(--font-orbitron)'
            }}
          >
            {tier}
          </span>

          {/* Skill abbreviation */}
          <span 
            className="text-lg font-bold text-white transition-colors duration-300"
            style={{ 
              fontFamily: 'var(--font-orbitron)',
              textShadow: isHovered ? `0 0 10px ${color}` : 'none'
            }}
          >
            {skill.abbr}
          </span>

          {/* Power dots */}
          <div className="flex gap-1 mt-1">
            {[...Array(5)].map((_, i) => {
              const filled = skill.level >= (i + 1) * 20
              return (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: filled ? color : `${color}20`,
                    boxShadow: filled && isHovered ? `0 0 8px ${color}` : 'none',
                    transitionDelay: `${i * 50}ms`
                  }}
                />
              )
            })}
          </div>
        </div>

        {/* Hover tooltip */}
        <div 
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-white/80 transition-all duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateY(0)' : 'translateY(-5px)'
          }}
        >
          {skill.name}
        </div>
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("LANG")
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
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

  const currentCategory = skillCategories.find(c => c.id === activeCategory)

  const handleHover = useCallback((name: string | null) => {
    setHoveredSkill(name)
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="skills"
      className="relative py-32 overflow-hidden bg-[#030303]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-carbon opacity-50" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Animated corner lines */}
      <div className="absolute top-0 left-0 w-32 h-32">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#ff0a3c] to-transparent" />
        <div className="absolute top-0 left-0 h-full w-[2px] bg-gradient-to-b from-[#ff0a3c] to-transparent" />
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32">
        <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-l from-[#00f0ff] to-transparent" />
        <div className="absolute bottom-0 right-0 h-full w-[2px] bg-gradient-to-t from-[#00f0ff] to-transparent" />
      </div>

      <div className="relative container mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="w-8 h-[2px] bg-[#ff0a3c]" />
            <span className="font-mono text-xs text-[#ff0a3c] tracking-widest">CAPABILITIES MATRIX</span>
            <div className="w-8 h-[2px] bg-[#ff0a3c]" />
          </div>
          <h2 
            className="text-4xl md:text-6xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            POWER <span className="text-gradient-cyan">GRID</span>
          </h2>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                activeCategory === category.id 
                  ? 'bg-[#0a0a0a] text-white border-[#ff0a3c]' 
                  : 'bg-transparent text-[#888] border-[#1f1f1f] hover:text-white hover:border-[#888]'
              } border clip-corner-br`}
            >
              <span className="mr-2" style={{ color: category.color }}>[</span>
              {category.id}
              <span className="ml-2" style={{ color: category.color }}>]</span>
              {activeCategory === category.id && (
                <div 
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ background: category.color }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Main display area */}
        <div className={`transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="relative max-w-6xl mx-auto">
            {/* HUD border frame */}
            <div className="absolute inset-0 border border-[#1f1f1f] pointer-events-none">
              <div className="absolute -top-3 left-6 px-4 py-1 bg-[#030303] border border-[#1f1f1f]">
                <span className="font-mono text-xs" style={{ color: currentCategory?.color }}>
                  {currentCategory?.name}
                </span>
              </div>
              <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-[#ff0a3c]" />
              <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#ff0a3c]" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-[#00f0ff]" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-[#00f0ff]" />
            </div>

            <div className="p-8 md:p-12">
              {/* Two-column layout: Radar + Hexagon Grid */}
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Left: Power Core Radar */}
                <div className="hidden lg:block">
                  {currentCategory && (
                    <PowerCore 
                      skills={currentCategory.skills} 
                      color={currentCategory.color} 
                      isVisible={isVisible}
                    />
                  )}
                </div>

                {/* Right: Hexagonal skill nodes */}
                <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
                  {currentCategory?.skills.map((skill, index) => (
                    <SkillNode
                      key={skill.name}
                      skill={skill}
                      color={currentCategory.color}
                      index={index}
                      isVisible={isVisible}
                      isHovered={hoveredSkill === skill.name}
                      onHover={handleHover}
                    />
                  ))}
                </div>
              </div>

              {/* Tier legend */}
              <div className="mt-12 pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-center gap-6">
                {[
                  { tier: "S", label: "MASTERY", range: "90-100" },
                  { tier: "A", label: "ADVANCED", range: "80-89" },
                  { tier: "B", label: "PROFICIENT", range: "70-79" },
                  { tier: "C", label: "LEARNING", range: "< 70" },
                ].map(({ tier, label, range }) => (
                  <div key={tier} className="flex items-center gap-2 font-mono text-xs">
                    <span 
                      className="w-6 h-6 flex items-center justify-center rounded font-bold"
                      style={{ 
                        backgroundColor: `${currentCategory?.color}20`,
                        color: currentCategory?.color,
                        fontFamily: 'var(--font-orbitron)'
                      }}
                    >
                      {tier}
                    </span>
                    <span className="text-[#888]">{label}</span>
                    <span className="text-[#555]">({range})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tech cloud */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["Docker", "Kubernetes", "CI/CD", "TDD", "Agile", "Microservices", "JWT", "OAuth", "WebSocket", "REST", "n8n", "QStash"].map((tag, i) => (
            <span 
              key={tag}
              className="px-4 py-2 bg-[#0a0a0a] border border-[#1f1f1f] font-mono text-xs text-[#888] hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all duration-300 cursor-default"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
