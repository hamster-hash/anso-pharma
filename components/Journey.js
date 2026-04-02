"use client"

import { useEffect, useRef } from "react"
import { Star, Heart, FlaskConical, Globe, Award, Users } from "lucide-react"

const milestones = [
  {
    year: "1970s",
    title: "Founded in Mumbai",
    desc: "ANSO Pharmaceuticals was established with a singular mission — to serve human ailing with quality medicines accessible to all Indians.",
  },
  {
    year: "1980s",
    title: "Expanding the Portfolio",
    desc: "Launched our first line of antibiotics and nutritional supplements, building trust among doctors and patients across Maharashtra.",
  },
  {
    year: "1990s",
    title: "Nationwide Reach",
    desc: "Expanded distribution networks across India, establishing ANSO as a reliable pharmaceutical brand in both urban and rural healthcare.",
  },
  {
    year: "2000s",
    title: "Innovation in Formulations",
    desc: "Introduced advanced combination therapies — Amoxan-CV, Anof-OZ, and the entire Makcef injectable series — setting new benchmarks in efficacy and compliance.",
  },
  {
    year: "2010s",
    title: "Specialty & Nutraceuticals",
    desc: "Entered specialised segments with Anof-M eye drops, Anso Tears ocular lubricant, Ansovit antioxidant range, and the Panso gastro series.",
  },
  {
    year: "2020s",
    title: "50+ Years & Still Growing",
    desc: "Today with 25+ products across 12 therapeutic categories, ANSO continues to be dedicated to better care — in the service of human ailing.",
  },
]

const stats = [
  { Icon: Award, value: "50+", label: "Years of Excellence" },
  { Icon: FlaskConical, value: "25+", label: "Unique Products" },
  { Icon: Globe, value: "Pan-India", label: "Distribution" },
  { Icon: Users, value: "Millions", label: "Lives Impacted" },
]

export default function Journey() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.07 }
    )
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="journey"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: "#001340" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />
      {/* Glow accents */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(200,16,46,0.12) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/3 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,48,135,0.18) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-18 reveal" style={{ marginBottom: "4.5rem" }}>
          <p className="text-xs font-semibold tracking-[4px] uppercase mb-3" style={{ color: "#D4A017" }}>
            Our Heritage
          </p>
          <h2
            className="text-white mb-5"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            50 Years of{" "}
            <span className="shimmer-text">Dedicated Care</span>
          </h2>
          <p className="text-white/45 max-w-xl mx-auto text-base leading-relaxed">
            From a humble beginning in Mumbai to a trusted name across India — our journey has
            always been driven by one purpose: better healthcare for every Indian.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20 reveal">
          {stats.map(({ Icon, value, label }) => (
            <div
              key={label}
              className="text-center p-5 rounded-2xl transition-all duration-300 group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)"
              }}
            >
              <Icon size={26} className="mx-auto mb-3" style={{ color: "#D4A017" }} />
              <div
                className="text-white text-3xl font-black"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {value}
              </div>
              <div className="text-white/35 text-[10px] tracking-[2.5px] uppercase mt-2">{label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: "24px",
              background: "linear-gradient(180deg, #003087, #C8102E, #D4A017)",
              opacity: 0.35,
            }}
          />
          {/* Desktop center line */}
          <style>{`
            @media (min-width: 768px) {
              .timeline-vline { left: 50% !important; transform: translateX(-1px); }
            }
          `}</style>
          <div
            className="absolute top-0 bottom-0 w-px timeline-vline"
            style={{
              left: "24px",
              background: "linear-gradient(180deg, #003087, #C8102E, #D4A017)",
              opacity: 0.35,
            }}
          />

          <div className="space-y-12">
            {milestones.map((m, i) => {
              const isRight = i % 2 === 0
              return (
                <div key={m.year} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  {/* Mobile layout */}
                  <div className="flex items-start gap-8 md:hidden">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0 mt-1.5 z-10"
                      style={{
                        background: "#D4A017",
                        border: "3px solid #001340",
                        marginLeft: "18px",
                        boxShadow: "0 0 0 2px rgba(212,160,23,0.3)",
                      }}
                    />
                    <div className="ml-2">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-sm font-bold" style={{ color: "#D4A017" }}>{m.year}</span>
                        <Star size={10} style={{ color: "#D4A017" }} />
                      </div>
                      <h3 className="text-white font-semibold text-base mb-1.5" style={{ fontFamily: "var(--font-display)" }}>
                        {m.title}
                      </h3>
                      <p className="text-white/45 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className={`hidden md:flex items-center gap-0 ${isRight ? "" : "flex-row-reverse"}`}>
                    <div className={`w-1/2 ${isRight ? "pr-12 text-right" : "pl-12 text-left"}`}>
                      <div className={`flex items-center gap-2 mb-1.5 ${isRight ? "justify-end" : "justify-start"}`}>
                        <Star size={11} style={{ color: "#D4A017" }} />
                        <span className="text-sm font-bold" style={{ color: "#D4A017" }}>{m.year}</span>
                      </div>
                      <h3
                        className="text-white font-semibold text-lg mb-2"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {m.title}
                      </h3>
                      <p className="text-white/45 text-sm leading-relaxed">{m.desc}</p>
                    </div>

                    {/* Center dot */}
                    <div className="relative flex-shrink-0 flex items-center justify-center w-6">
                      <div
                        className="w-3 h-3 rounded-full z-10"
                        style={{
                          background: "#D4A017",
                          border: "3px solid #001340",
                          boxShadow: "0 0 0 3px rgba(212,160,23,0.25)",
                        }}
                      />
                    </div>

                    <div className="w-1/2" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mission card */}
        <div
          className="mt-20 rounded-3xl p-8 md:p-12 text-center reveal"
          style={{
            background: "linear-gradient(135deg, rgba(200,16,46,0.1), rgba(0,48,135,0.13))",
            border: "1px solid rgba(200,16,46,0.25)",
          }}
        >
          <Heart size={30} className="mx-auto mb-4" style={{ color: "#C8102E" }} />
          <h3
            className="text-white text-2xl font-bold mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Mission
          </h3>
          <p
            className="shimmer-text text-3xl md:text-4xl font-black mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            &ldquo;Dedicated to Better Care&rdquo;
          </p>
          <p className="text-white/45 max-w-lg mx-auto text-sm leading-relaxed">
            At ANSO, every tablet, capsule, and drop we manufacture carries the weight of a promise —
            the promise of quality, efficacy, and compassion in the service of human ailing.
          </p>
        </div>
      </div>
    </section>
  )
}
