import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatIBring from "./components/WhatIBring";
import FeaturedProject from "./components/FeaturedProject";
import Projects from "./components/Projects";
import Dashboards from "./components/Dashboards";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhatIBring />
      <FeaturedProject />
      <Projects />
      <Dashboards />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
