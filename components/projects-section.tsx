"use client"

import { useEffect, useRef, useState } from "react"

const projects = [
  {
    id: "MISSION_001",
    codename: "AI SENTINEL",
    title: "AI-Powered Content Detection System",
    status: "DEPLOYED",
    classification: "ALPHA",
    tech: ["Python", "Node.js", "Hugging Face", "Docker"],
    metrics: [
      { label: "ACCURACY", value: "92%" },
      { label: "THROUGHPUT", value: "1K/hr" },
      { label: "UPTIME", value: "99.8%" },
    ],
    description: "Engineered an intelligent ML-based agent detecting AI-generated content using Hugging Face transformer models for advanced NLP and text classification.",
    highlights: [
      "92% detection accuracy rate",
      "Scalable RESTful API serving 1000+ requests/hour",
      "Containerized with Docker for deployment"
    ]
  },
  {
    id: "MISSION_002",
    codename: "TASK NEXUS",
    title: "Enterprise Task Management Platform",
    status: "ACTIVE",
    classification: "BETA",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    metrics: [
      { label: "USERS", value: "500+" },
      { label: "REAL-TIME", value: "YES" },
      { label: "CI/CD", value: "AUTO" },
    ],
    description: "Full-stack SaaS application with real-time collaboration features using WebSocket, JWT-based auth, and role-based access control.",
    highlights: [
      "Real-time collaboration via WebSocket",
      "JWT + RBAC security system",
      "Automated CI/CD pipeline"
    ]
  },
  {
    id: "MISSION_003",
    codename: "PULSE ALERT",
    title: "Subscription Notification API",
    status: "DEPLOYED",
    classification: "GAMMA",
    tech: ["Node.js", "Express", "MongoDB", "QStash"],
    metrics: [
      { label: "EMAILS", value: "5K/mo" },
      { label: "DELIVERY", value: "99.9%" },
      { label: "ENCRYPTED", value: "YES" },
    ],
    description: "Automated subscription tracking system with reliable task scheduling and asynchronous job processing via QStash.",
    highlights: [
      "5000+ reminder emails monthly",
      "99.9% delivery rate",
      "bcrypt encrypted storage"
    ]
  },
  {
    id: "MISSION_004",
    codename: "COMMERCE HUB",
    title: "E-Commerce Platform",
    status: "LIVE",
    classification: "DELTA",
    tech: ["WordPress", "WooCommerce", "PHP", "Stripe"],
    metrics: [
      { label: "REVENUE", value: "$10K/mo" },
      { label: "ABANDON", value: "-25%" },
      { label: "SEO", value: "TOP 10" },
    ],
    description: "Custom e-commerce solution with integrated payment gateways, automated inventory management, and SEO optimization.",
    highlights: [
      "$10K+ monthly transactions",
      "25% reduced cart abandonment",
      "Top 10 Google rankings"
    ]
  },
  {
    id: "MISSION_005",
    codename: "FLOW AUTOMATOR",
    title: "Intelligent Workflow Automation",
    status: "DEPLOYED",
    classification: "EPSILON",
    tech: ["n8n", "Node.js", "REST APIs"],
    metrics: [
      { label: "SERVICES", value: "10+" },
      { label: "SAVINGS", value: "70%" },
      { label: "EXEC/MO", value: "10K+" },
    ],
    description: "Multi-step automation workflows connecting CRM, email, Slack, and other services with custom integrations.",
    highlights: [
      "70% reduced manual effort",
      "10+ integrated services",
      "10,000+ monthly executions"
    ]
  },
  {
    id: "MISSION_006",
    codename: "MEDIC CORE",
    title: "Hospital Management System",
    status: "QA_COMPLETE",
    classification: "ZETA",
    tech: ["Java", "Jenkins", "Docker", "JUnit"],
    metrics: [
      { label: "FEATURES", value: "35+" },
      { label: "COVERAGE", value: "85%" },
      { label: "HIPAA", value: "COMPLIANT" },
    ],
    description: "Led QA for healthcare system with automated testing pipeline achieving 85% code coverage and HIPAA compliance.",
    highlights: [
      "35+ critical features tested",
      "85% code coverage",
      "HIPAA compliance verified"
    ]
  },
]

const statusColors: Record<string, string> = {
  DEPLOYED: "#00ff88",
  ACTIVE: "#00f0ff",
  LIVE: "#ff0a3c",
  QA_COMPLETE: "#ffaa00",
}

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section 
      ref={sectionRef}
      id="projects"
      className="relative py-32 overflow-hidden bg-[#050505]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Animated lines */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ff0a3c]/20 to-transparent" />
      <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00f0ff]/20 to-transparent" />

      <div className="relative container mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-[#ff0a3c]" />
            <span className="font-mono text-xs text-[#ff0a3c] tracking-widest">MISSION DATABASE</span>
          </div>
          <h2 
            className="text-4xl md:text-6xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            DEPLOYED <span className="text-gradient-rog">OPERATIONS</span>
          </h2>
          <p className="mt-4 font-mono text-sm text-[#888] max-w-2xl">
            {'>'} Each mission represents a production-ready system built with precision engineering and deployed for real-world impact.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div className={`relative h-full bg-[#0a0a0a] border transition-all duration-300 overflow-hidden ${activeProject === project.id ? 'border-[#ff0a3c]/50 shadow-[0_0_40px_rgba(255,10,60,0.15)]' : 'border-[#1f1f1f]'}`}>
                {/* Header bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-[#1f1f1f]">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#ff0a3c]">{project.id}</span>
                    <div className="w-px h-4 bg-[#1f1f1f]" />
                    <span className="font-mono text-[10px] text-[#888]">{project.classification}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: statusColors[project.status] }}
                    />
                    <span 
                      className="font-mono text-[10px]"
                      style={{ color: statusColors[project.status] }}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Codename */}
                  <div className="mb-4">
                    <div className="font-mono text-[10px] text-[#888] mb-1">CODENAME</div>
                    <h3 
                      className="text-xl font-bold text-gradient-rog"
                      style={{ fontFamily: 'var(--font-orbitron)' }}
                    >
                      {project.codename}
                    </h3>
                  </div>

                  {/* Title */}
                  <p className="font-mono text-sm text-white mb-4">{project.title}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="text-center p-2 bg-[#050505] border border-[#1f1f1f]">
                        <div className="font-mono text-[10px] text-[#888] mb-1">{metric.label}</div>
                        <div 
                          className="font-mono text-sm font-bold text-[#00f0ff]"
                          style={{ fontFamily: 'var(--font-orbitron)' }}
                        >
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="font-mono text-xs text-[#888] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-2 py-1 bg-[#050505] border border-[#1f1f1f] font-mono text-[10px] text-[#ff0a3c] group-hover:border-[#ff0a3c]/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover reveal highlights */}
                <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0a0a] to-[#0a0a0a]/95 transition-all duration-300 ${activeProject === project.id ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                  <div className="p-6 border-t border-[#ff0a3c]/30">
                    <div className="font-mono text-[10px] text-[#ff0a3c] mb-2">KEY_ACHIEVEMENTS</div>
                    <ul className="space-y-1">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="font-mono text-xs text-[#888] flex items-start gap-2">
                          <span className="text-[#00f0ff]">▹</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-[#ff0a3c]/20 group-hover:border-[#ff0a3c]/50 transition-colors" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-[#00f0ff]/20 group-hover:border-[#00f0ff]/50 transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Stats footer */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "15+", label: "TOTAL MISSIONS" },
            { value: "100%", label: "COMPLETION RATE" },
            { value: "PRODUCTION", label: "DEPLOYMENT STATUS" },
            { value: "ENTERPRISE", label: "SCALE LEVEL" },
          ].map((stat, i) => (
            <div 
              key={i}
              className="p-6 bg-[#0a0a0a] border border-[#1f1f1f] text-center hover:border-[#ff0a3c]/30 transition-colors"
            >
              <div 
                className="text-2xl font-bold text-[#ff0a3c] mb-2"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-[#888]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
