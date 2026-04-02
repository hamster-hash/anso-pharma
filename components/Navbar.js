"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { label: "Products", href: "#products" },
  { label: "Our Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-nav-scrolled" : "glass-nav"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: "linear-gradient(135deg, #C8102E, #7a0018)" }}
          >
            <span className="text-white font-black text-lg" style={{ fontFamily: "serif" }}>A</span>
          </div>
          <div>
            <div className="text-white font-black text-xl tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              ANSO
            </div>
            <div className="text-white/50 text-[10px] tracking-[3px] uppercase leading-none">
              Pharmaceuticals
            </div>
          </div>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/75 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-anso-gold group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
          <a href="#contact" className="btn-primary text-sm py-2.5 px-5">
            Book a Meeting
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 flex flex-col gap-4 border-t border-white/10 pt-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/75 hover:text-white text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary text-sm py-3 text-center justify-center"
            onClick={() => setOpen(false)}
          >
            Book a Meeting
          </a>
        </div>
      </div>
    </nav>
  )
}
