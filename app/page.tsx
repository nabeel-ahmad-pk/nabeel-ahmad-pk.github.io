import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import WorkShowcase from "@/components/sections/WorkShowcase";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Philosophy from "@/components/sections/Philosophy";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <WorkShowcase />
      <Experience />
      <Education />
      <Philosophy />
      <Contact />
    </>
  );
}
