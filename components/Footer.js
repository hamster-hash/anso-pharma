export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: "#000812", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <a href="#hero" className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
              style={{ background: "linear-gradient(135deg, #C8102E, #7a0018)" }}
            >
              <span className="text-white font-black text-base" style={{ fontFamily: "serif" }}>A</span>
            </div>
            <div>
              <div className="text-white font-black text-lg tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                ANSO
              </div>
              <div className="text-white/35 text-[10px] tracking-[3px] uppercase leading-none">
                Pharmaceuticals Pvt. Ltd.
              </div>
            </div>
          </a>

          {/* Nav links */}
          <div className="flex gap-7">
            {["Products", "Journey", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-white/35 hover:text-white/75 text-sm transition-colors duration-200"
              >
                {l}
              </a>
            ))}
          </div>

          {/* Tagline */}
          <p className="text-white/20 text-xs text-center italic">
            &ldquo;In the Service of Human Ailing&rdquo;
          </p>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
        >
          <p className="text-white/22 text-xs">
            © {year} ANSO Pharmaceuticals Pvt. Ltd. Mumbai, India. All rights reserved.
          </p>
          <p className="text-white/22 text-xs">
            Website made by{" "}
            <span className="font-bold" style={{ color: "#D4A017" }}>RAFF.CO</span>
            {" "}owned by{" "}
            <span className="font-bold" style={{ color: "#D4A017" }}>Rafe Kalim</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
