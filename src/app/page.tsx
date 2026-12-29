import Providers from "@/components/Providers";
import BackdropFX from "@/components/BackdropFX";
import ScrollProgress from "@/components/ScrollProgress";
import CursorTrail from "@/components/CursorTrail";
import Connector from "@/components/Connector";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <Providers>
      <BackdropFX />
      <ScrollProgress />
      <CursorTrail />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Connector />
        <About />
        <Connector flip />
        <Experience />
        <Connector />
        <Projects />
        <Connector flip />
        <Skills />
        <Connector />
        <Contact />
      </main>
      <Footer />
    </Providers>
  );
}
