import About from "@/components/About";
import Contact from "@/components/Contact";
import CreativeProcess from "@/components/CreativeProcess";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Results from "@/components/Results";
import TickerStrip from "@/components/TickerStrip";
import Tools from "@/components/Tools";

export default function Page() {
  return (
    <>
      <main className="relative z-10">
        <Hero />
        <TickerStrip />
        <Portfolio />
        <CreativeProcess />
        <About />
        <Tools />
        <Results />
        <FAQ />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
