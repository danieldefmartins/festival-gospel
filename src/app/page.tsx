import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import About from "@/components/About";
import Lineup from "@/components/Lineup";
import Schedule from "@/components/Schedule";
import FoodTrucks from "@/components/FoodTrucks";
import Sponsors from "@/components/Sponsors";
import Volunteers from "@/components/Volunteers";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Countdown />
        <About />
        <Lineup />
        <Schedule />
        <FoodTrucks />
        <Sponsors />
        <Volunteers />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
