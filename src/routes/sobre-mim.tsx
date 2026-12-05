import { createFileRoute } from "@tanstack/react-router";
import {
  AboutSection,
  DifferencesSection,
  TestimonialsSection,
  FinalCTA,
} from "@/components/real-estate/sections";
import { pageHead } from "@/lib/site-media";
export const Route = createFileRoute("/sobre-mim")({
  head: () =>
    pageHead(
      "Sobre Elane Martins | Corretora de Imóveis, CRECI 19753",
      "Conheça Elane Martins e seu compromisso com uma jornada de compra mais simples, segura e tranquila. Atendimento personalizado em cada etapa.",
    ),
  component: AboutPage,
});
function AboutPage() {
  return (
    <>
      <AboutSection asPageStart />
      <DifferencesSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
