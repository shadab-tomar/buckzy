import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Awards from "@/components/sections/Awards";
import Capabilities from "@/components/sections/Capabilities";
import Platform from "@/components/sections/Platform";
import Bento from "@/components/sections/Bento";
import Industries from "@/components/sections/Industries";
import Benefits from "@/components/sections/Benefits";
import Plans from "@/components/sections/Plans";
import Network from "@/components/sections/Network";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Clients />
        <Capabilities />
        <Platform />
        <Bento />
        <Industries />
        <Benefits />
        <Plans />
        <Network />
        <Awards />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
