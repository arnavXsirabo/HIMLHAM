import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Destinations } from "@/components/Destinations";
import { Gallery } from "@/components/Gallery";
import { Feedback } from "@/components/Feedback";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero stays pinned while About rises smoothly over it on scroll */}
        <div id="home" className="relative">
          <Hero />
          <About />
        </div>
        <div className="relative z-10">
          <Services />
          <Destinations />
          <Gallery />
          <Feedback />
          <Contact />
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
