"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Hero from "@/components/content/Hero";
import About from "@/components/content/About";
import Projects from "@/components/content/Projects";
import Contact from "@/components/content/Contact";

// Lazy-load the WebGL canvas client-side only — three.js can't render on the server.
const ScrollScene = dynamic(() => import("@/components/ScrollScene"), {
  ssr: false,
});

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <ScrollScene />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
