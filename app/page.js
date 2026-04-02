import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import TrustStrip from "@/components/TrustStrip"
import Products from "@/components/Products"
import Journey from "@/components/Journey"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustStrip />
      <Products />
      <Journey />
      <Contact />
      <Footer />
    </main>
  )
}
