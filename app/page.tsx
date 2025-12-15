"use client";

import ContactSection from "../components/ContactSection";
import HomeSection from "../components/HomeSection";
import ProjectsSection from "../components/ProjectsSection";
import TechSection from "../components/TechSection";
import Header from "../components/Header";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#1F142D] text-white">
      <Header />

      <main>
        <section id="home" className="min-h-screen pt-20">
          <HomeSection />
        </section>

        <section id="projetos" className="py-20">
          <ProjectsSection />
        </section>

        <section id="tecnologias" className="py-20">
          <TechSection />
        </section>

        <section id="contato" className="py-20">
          <ContactSection />
        </section>
      </main>
    </div>
  );
}
