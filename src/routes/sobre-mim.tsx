import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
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
      <PageIntro
        eyebrow="Sua corretora, sua parceira"
        title="Prazer, Elane Martins."
        description="Acredito que encontrar um imóvel é mais do que escolher um endereço. É dar espaço aos seus planos."
      />
      <AboutSection />
      <DifferencesSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
