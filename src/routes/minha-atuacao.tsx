import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  ProfileSection,
  DifferencesSection,
  FirstHomeSection,
  CoastSection,
  FinalCTA,
} from "@/components/real-estate/sections";
import { pageHead } from "@/lib/site-media";
export const Route = createFileRoute("/minha-atuacao")({
  head: () =>
    pageHead(
      "Minha atuação | Elane Martins, Corretora de Imóveis",
      "Conheça o atendimento de Elane Martins para Minha Casa Minha Vida, imóveis de médio e alto padrão e oportunidades no litoral. CRECI 19753.",
    ),
  component: ExpertisePage,
});
function ExpertisePage() {
  return (
    <>
      <PageIntro
        eyebrow="Cuidado em todas as escolhas"
        title="Diferentes planos. O mesmo compromisso."
        description="Um atendimento que começa entendendo você e acompanha cada etapa da sua jornada de compra."
      />
      <ProfileSection />
      <DifferencesSection />
      <FirstHomeSection />
      <CoastSection />
      <FinalCTA />
    </>
  );
}
