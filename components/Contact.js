"use client"

import { useEffect, useRef } from "react"
import { Phone, Mail, MapPin, Calendar, ArrowRight, Clock } from "lucide-react"

export default function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.07 }
    )
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const openCalendly = () => {
    // 🔧 REPLACE this URL with your actual Calendly scheduling link
    window.open("https://calendly.com/your-calendly-link", "_blank")
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // 🔧 Wire up your form submission logic here (e.g. EmailJS, formspree, API route)
    alert("Thanks! We'll get back to you shortly.")
  }

  return (
    <section id="contact" ref={ref} className="calendly-section py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-semibold tracking-[4px] uppercase mb-3" style={{ color: "#D4A017" }}>
            Connect With Us
          </p>
          <h2
            className="text-white mb-5"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 700,
            }}
          >
            Book a Meeting &{" "}
            <span className="shimmer-text">Get in Touch</span>
          </h2>
          <p className="text-white/45 max-w-xl mx-auto text-base leading-relaxed">
            Whether you&apos;re a physician, distributor, or healthcare partner —
            we&apos;d love to connect. Book a slot or reach out directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* LEFT — Calendly CTA */}
          <div
            className="rounded-3xl p-7 reveal"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(200,16,46,0.18)" }}
              >
                <Calendar size={22} style={{ color: "#C8102E" }} />
              </div>
              <div>
                <h3
                  className="text-white font-bold text-lg"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Schedule a Meeting
                </h3>
                <p className="text-white/35 text-sm">Pick your preferred slot</p>
              </div>
            </div>

            {/* Meeting details */}
            <div className="space-y-3 mb-8">
              {[
                { Icon: Clock, text: "30-minute product consultation" },
                { Icon: Calendar, text: "Available Mon–Sat, 10 AM – 6 PM IST" },
                { Icon: Phone, text: "Video call or phone meeting options" },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Icon size={15} style={{ color: "#D4A017", flexShrink: 0 }} />
                  <span className="text-white/55 text-sm">{text}</span>
                </div>
              ))}
            </div>

            {/* Main CTA */}
            <button onClick={openCalendly} className="btn-primary w-full justify-center text-sm group">
              Open Calendar & Book a Slot
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-center text-white/25 text-xs mt-3">
              Powered by Calendly — No account needed
            </p>

            {/* Calendly inline embed */}
            {/* 🔧 Replace the src URL with your real Calendly link */}
            <div
              className="mt-6 rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.08)", minHeight: 340 }}
            >
              <iframe
                src="https://calendly.com/your-calendly-link"
                width="100%"
                height="340"
                frameBorder="0"
                title="Book a meeting with ANSO Pharmaceuticals"
                style={{ borderRadius: "16px", display: "block" }}
              />
            </div>
          </div>

          {/* RIGHT — Contact info + quick form */}
          <div className="space-y-5 reveal" style={{ transitionDelay: "100ms" }}>

            {/* Info tiles */}
            {[
              {
                Icon: MapPin,
                title: "Our Office",
                content: "ANSO Pharmaceuticals Pvt. Ltd.\nMumbai, Maharashtra, India",
              },
              {
                Icon: Phone,
                title: "Call Us",
                content: "+91 XXXXX XXXXX\nMon–Sat: 10 AM – 6 PM IST",
              },
              {
                Icon: Mail,
                title: "Email Us",
                content: "info@ansopharma.com\norders@ansopharma.com",
              },
            ].map(({ Icon, title, content }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.045)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(0,48,135,0.35)" }}
                >
                  <Icon size={17} style={{ color: "#D4A017" }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">{title}</p>
                  <p className="text-white/45 text-sm leading-relaxed whitespace-pre-line">{content}</p>
                </div>
              </div>
            ))}

            {/* Quick enquiry form */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.045)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <h4
                className="text-white font-semibold mb-4 text-base"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Quick Enquiry
              </h4>
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="dark-input"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="dark-input"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="dark-input"
                />
                <textarea
                  placeholder="Your message or product enquiry..."
                  rows={3}
                  className="dark-input"
                />
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Enquiry <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
