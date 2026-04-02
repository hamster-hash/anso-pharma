import "./globals.css"

export const metadata = {
  title: "ANSO Pharmaceuticals Pvt. Ltd. | In the Service of Human Ailing",
  description:
    "ANSO Pharmaceuticals — Mumbai-based pharmaceutical company dedicated to better care for 50+ years. Antibiotics, supplements, eye drops, injections and more.",
  keywords: "ANSO Pharma, pharmaceuticals, Mumbai, antibiotics, Amoxan, Makcef, Panso, Ansovit",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
