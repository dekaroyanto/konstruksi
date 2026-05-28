"use client";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import TopManagement from "@/components/TopManagement";
import Projects from "@/components/Projects";
import VideoShowcase from "@/components/VideoShowcase";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <TopManagement />
      <Projects />
      <VideoShowcase />
      <Contact />
    </>
  );
}
