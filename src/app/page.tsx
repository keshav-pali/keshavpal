import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Research } from "@/components/Research";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.role}`,
  description: PORTFOLIO_DATA.summary,
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070d16] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Research />
      </main>
      <Footer />
    </div>
  );
}