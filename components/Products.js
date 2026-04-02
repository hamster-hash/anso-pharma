"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, ChevronUp, FlaskConical, Pill, ArrowRight } from "lucide-react"
import { products } from "./productData"

const CATEGORIES = [
  "All",
  "Antibiotic",
  "Injectable Antibiotic",
  "Ophthalmology",
  "Anti-infective",
  "Nutraceutical",
  "Digestive",
  "Bone Health",
  "Antipyretic",
  "Gastroenterology",
  "Pain & Inflammation",
  "Haematinic",
  "Anthelmintic",
]

export default function Products() {
  const [active, setActive] = useState("All")
  const [expanded, setExpanded] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.07 }
    )
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const filtered = active === "All" ? products : products.filter((p) => p.category === active)

  return (
    <section id="products" ref={sectionRef} className="py-24 mesh-bg">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section heading */}
        <div className="text-center mb-14 reveal">
          <p className="section-label mb-3">Product Portfolio</p>
          <h2 className="section-title mb-4">
            Our Complete <br />
            <span style={{ color: "#C8102E" }}>Medicine Catalog</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Every ANSO product is engineered with precision — combining the best active pharmaceutical
            ingredients to deliver reliable, effective healthcare outcomes.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="reveal flex flex-wrap gap-2 justify-center mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActive(cat); setExpanded(null) }}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                background: active === cat ? "#003087" : "#fff",
                color: active === cat ? "#fff" : "#6b7280",
                border: active === cat ? "1px solid #003087" : "1px solid #e5e7eb",
                transform: active === cat ? "scale(1.05)" : "scale(1)",
                boxShadow: active === cat ? "0 4px 14px rgba(0,48,135,0.25)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((product, i) => {
            const isOpen = expanded === product.id
            return (
              <div
                key={product.id}
                className="product-card reveal"
                style={{ transitionDelay: `${(i % 6) * 55}ms` }}
              >
                {/* Card top header */}
                <div
                  className="p-5"
                  style={{
                    background: `linear-gradient(135deg, ${product.categoryColor}09, ${product.categoryColor}16)`,
                    borderBottom: `1px solid ${product.categoryColor}18`,
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="tag"
                      style={{
                        background: `${product.categoryColor}14`,
                        color: product.categoryColor,
                        border: `1px solid ${product.categoryColor}28`,
                      }}
                    >
                      <FlaskConical size={10} />
                      {product.category}
                    </span>
                    {product.badge && (
                      <span
                        className="tag"
                        style={{
                          background: "rgba(200,16,46,0.1)",
                          color: "#C8102E",
                          border: "1px solid rgba(200,16,46,0.22)",
                        }}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ fontFamily: "var(--font-display)", color: "#001340" }}
                  >
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-xs mb-3">{product.form}</p>
                  <p className="text-gray-500 text-sm leading-relaxed italic">
                    &ldquo;{product.tagline}&rdquo;
                  </p>
                </div>

                {/* Components preview */}
                <div className="p-5">
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5"
                    style={{ color: "#003087" }}
                  >
                    <Pill size={12} /> Active Components
                  </p>

                  <div className="space-y-2 mb-4">
                    {product.components.slice(0, 2).map((c, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-gray-50">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ background: product.categoryColor }}
                        />
                        <div>
                          <span className="text-xs font-semibold text-gray-800">{c.name}</span>
                          {c.dose && c.dose !== "–" && (
                            <span className="text-xs text-gray-400 ml-1.5">({c.dose})</span>
                          )}
                          <p className="text-xs text-gray-500 mt-0.5 leading-snug">{c.role}</p>
                        </div>
                      </div>
                    ))}
                    {product.components.length > 2 && !isOpen && (
                      <p className="text-xs text-gray-400 pl-2">
                        +{product.components.length - 2} more component{product.components.length - 2 > 1 ? "s" : ""}...
                      </p>
                    )}
                  </div>

                  {/* Expanded full details */}
                  {isOpen && (
                    <div className="space-y-4 mb-4">
                      {product.components.length > 2 && (
                        <div className="space-y-2">
                          {product.components.slice(2).map((c, idx) => (
                            <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-gray-50">
                              <div
                                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                                style={{ background: product.categoryColor }}
                              />
                              <div>
                                <span className="text-xs font-semibold text-gray-800">{c.name}</span>
                                {c.dose && c.dose !== "–" && (
                                  <span className="text-xs text-gray-400 ml-1.5">({c.dose})</span>
                                )}
                                <p className="text-xs text-gray-500 mt-0.5 leading-snug">{c.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Indications */}
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Indications
                        </p>
                        <ul className="space-y-1">
                          {product.indications.map((ind, idx) => (
                            <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="flex-shrink-0" style={{ color: product.categoryColor }}>▸</span>
                              {ind}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Key Highlights */}
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Key Highlights
                        </p>
                        <ul className="space-y-1">
                          {product.highlights.map((h, idx) => (
                            <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="flex-shrink-0" style={{ color: "#D4A017" }}>✦</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Toggle button */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : product.id)}
                    className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-xl transition-all duration-200 mt-1"
                    style={{
                      color: product.categoryColor,
                      background: `${product.categoryColor}0a`,
                    }}
                  >
                    {isOpen ? (
                      <><ChevronUp size={14} /> Show Less</>
                    ) : (
                      <>Full Details <ChevronDown size={14} /></>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-gray-400 mb-4 text-sm">
            Interested in a specific product or want to discuss bulk requirements?
          </p>
          <a href="#contact" className="btn-primary inline-flex">
            Talk to Our Team <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
