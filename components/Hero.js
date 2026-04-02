"use client"

import { useEffect, useRef } from "react"
import { ChevronDown, ArrowRight, Shield } from "lucide-react"

export default function Hero() {
  const heroRef = useRef(null)

  // Subtle parallax on mouse move
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14
      const y = (e.clientY / window.innerHeight - 0.5) * 8
      el.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="bg-img relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ transition: "background-position 0.08s ease-out" }}
    >
      {/* Floating ambient orbs */}
      <div
        className="absolute top-1/4 left-1/5 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(0,48,135,0.22)", animation: "float 7s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(200,16,46,0.16)", animation: "float 9s ease-in-out infinite", animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-56 h-56 rounded-full blur-2xl pointer-events-none"
        style={{ background: "rgba(212,160,23,0.12)", animation: "float 11s ease-in-out infinite", animationDelay: "4s" }}
      />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto opaccity-1 ">

        {/* Badge pill */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            backdropFilter: "blur(12px)",
            animation: "fadeUp 0.7s ease 0.1s forwards",
            opacity: 1,
          }}
        >
          <Shield size={13} style={{ color: "#D4A017" }} />
          <span className="text-white/85 text-xs font-medium tracking-[3px] uppercase">
            50+ Years of Trusted Healthcare
          </span>
          <Shield size={13} style={{ color: "#D4A017" }} />
        </div>

        {/* Big headline */}
        <h1
          className="text-white leading-tight mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 9vw, 7rem)",
            fontWeight: 900,
            animation: "fadeUp 0.85s ease 0.2s forwards",
            opacity: 1,
          }}
        >
          In the Service of
          <span className="shimmer-text block">Human Ailing</span>
        </h1>

        {/* Subtext */}
        <p
          className="text-white/65 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ animation: "fadeUp 0.85s ease 0.4s forwards", opacity: 1 }}
        >
          ANSO Pharmaceuticals Pvt. Ltd. — Mumbai&apos;s dedicated pharmaceutical partner.
          Crafting quality medicines that heal, protect, and empower millions across India.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ animation: "fadeUp 0.85s ease 0.6s forwards", opacity: 1 }}
        >
          <a href="#contact" className="btn-primary text-base">
            Book a Meeting <ArrowRight size={18} />
          </a>
          <a href="#products" className="btn-outline text-base">
            Explore Products <ChevronDown size={18} />
          </a>
        </div>

        {/* Mini stats */}
        <div
          className="mt-16 flex justify-center gap-12 md:gap-16"
          style={{ animation: "fadeUp 0.85s ease 0.8s forwards", opacity: 1 }}
        >
          {[
            { n: "50+", label: "Years" },
            { n: "25+", label: "Products" },
            { n: "Pan-India", label: "Reach" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-3xl md:text-4xl font-black text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.n}
              </div>
              <div className="text-white/45 text-[10px] tracking-[3px] uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: "fadeIn 1s ease 1.3s forwards", opacity: 1 }}
      >
        <span className="text-white/35 text-[10px] tracking-[3px] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/35 to-transparent" />
      </div>

      {/* Bottom wave into next section */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 72C120 64 240 48 360 42.7C480 37.3 600 42.7 720 48C840 53.3 960 58.7 1080 56C1200 53.3 1320 42.7 1380 37.3L1440 32V80H0Z"
            fill="#f0f4ff"
          />
        </svg>
      </div>
    </section>
  )
}
