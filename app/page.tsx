import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import PinnedScrollytelling, { PanelData } from "@/components/PinnedScrollytelling";
import Services from "@/components/Services";
import Products from "@/components/Products";
import StackMarquee from "@/components/StackMarquee";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const scrollyPanels: PanelData[] = [
  {
    id: "panel-1",
    title: "A New Dimension",
    description: "Scroll down to see the GSAP pinning in action. This panel fades out and scales up slightly as the next one takes its place, creating a cinematic depth effect.",
  },
  {
    id: "panel-2",
    title: "Seamless Transitions",
    description: "Powered by Lenis smooth scrolling and GSAP ScrollTrigger scrubbing. The outgoing and incoming animations overlap flawlessly.",
    imageSrc: "/assets/zt-logo-blue.png",
  },
  {
    id: "panel-3",
    title: "Limitless Potential",
    description: "Easily add as many panels as you want. The component dynamically calculates the pin duration based on the number of panels.",
  }
];

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Vision />
      <PinnedScrollytelling panels={scrollyPanels} />
      <Services />
      <Products />
      <StackMarquee />
      <Contact />
      <Footer />
    </main>
  );
}
