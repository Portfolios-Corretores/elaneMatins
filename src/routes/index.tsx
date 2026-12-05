import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  ProfileSection,
  PropertiesSection,
  AboutSection,
  DifferencesSection,
  FirstHomeSection,
  CoastSection,
  TestimonialsSection,
  FinalCTA,
} from "@/components/real-estate/sections";
import { pageHead } from "@/lib/site-media";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Elane Martins | Corretora de Imóveis",
      "Encontre seu imóvel ideal com Elane Martins. Minha Casa Minha Vida, imóveis de médio e alto padrão e oportunidades no litoral. CRECI 19753.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: "Elane Martins",
          description:
            "Corretora de Imóveis — CRECI 19753. Atendimento personalizado para compradores de imóveis.",
          telephone: "+5581998720333",
          email: "elanecoleta@gmail.com",
          sameAs: ["https://www.instagram.com/corretoraelanemartins/"],
          identifier: "CRECI 19753",
        }),
      },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProfileSection />
      <PropertiesSection />
      <DifferencesSection />
      <FirstHomeSection />
      <CoastSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
