import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import { Skills, Equipment } from "@/components/Skills";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="relative bg-[#050505]">
      <LoadingScreen />
      <CustomCursor />
      
      <Navbar />
      
      <div className="space-y-0">
        <Hero />
        <About />
        <Skills />
        <Equipment />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </div>
      
      <Footer />
    </main>
  );
}
