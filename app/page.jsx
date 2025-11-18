"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Metrics from "./components/Metrics";
import Testimonials from "./components/Testimonials";

import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Page() {
  const heroImage = "/hero-ai.png";

  return (
    <div id="top" className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        <Hero heroImage={heroImage} />
        <Features />
        <Metrics />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
