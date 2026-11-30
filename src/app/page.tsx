import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Playground } from "@/components/sections/Playground";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Gallery />
      <About />
      <Services />
      <Playground />
      <Contact />
    </>
  );
}
