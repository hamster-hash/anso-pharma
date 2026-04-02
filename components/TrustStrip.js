const items = [
  "✦ Amoxan CV-625",
  "✦ Anof-M Eye Drops",
  "✦ Makcef Injection",
  "✦ Panso-40",
  "✦ Ansovit Capsules",
  "✦ Ansofer-XT",
  "✦ Zoband",
  "✦ Anoser-AP",
  "✦ Calso-D",
  "✦ Nimso-MF Suspension",
  "✦ Anof-OZ",
  "✦ Ansozyme Syrup",
  "✦ Makcef-S Injection",
  "✦ Panso-DSR",
  "✦ Anso Tears",
  "✦ Makcef-XP",
]

// Duplicate so the loop is seamless
const doubled = [...items, ...items]

export default function TrustStrip() {
  return (
    <div
      className="py-3.5 overflow-hidden"
      style={{
        background: "linear-gradient(90deg, #001340, #003087, #001340)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex animate-scroll-left whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-block px-7 text-white/55 text-sm font-medium tracking-wide flex-shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
