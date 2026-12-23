
import type { Metadata } from "next";

import { Hero } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://acostadev.dev/#person",
      name: "Lougui Andre Acosta Medina",
      alternateName: "Andre Acosta Medina",
      url: "https://acostadev.dev/",
      jobTitle: "Software Developer",
      description:
        "Desarrollador de software y estudiante de Ingeniería de Sistemas.",
      sameAs: [
        "https://github.com/LouguiAcostaMedina",
      ],
      knowsAbout: [
        "Software Engineering",
        "Full Stack Development",
        "Backend Development",
        "Software Architecture",
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://acostadev.dev/#website",
      url: "https://acostadev.dev/",
      name: "AcostaDev",
      description:
        "Portafolio profesional de ingeniería de software y desarrollo Full Stack.",
      inLanguage: "es-PE",
      author: {
        "@id": "https://acostadev.dev/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://acostadev.dev/#profile",
      url: "https://acostadev.dev/",
      name: "Andre Acosta Medina | AcostaDev",
      isPartOf: {
        "@id": "https://acostadev.dev/#website",
      },
      mainEntity: {
        "@id": "https://acostadev.dev/#person",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Hero />
      <ProjectsSection />
      <AboutSection />
      <TechStackSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}

