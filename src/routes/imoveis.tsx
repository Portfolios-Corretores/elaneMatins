import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  PropertiesSection,
  ProfileSection,
  FinalCTA,
} from "@/components/real-estate/sections";
import { pageHead } from "@/lib/site-media";
export const Route = createFileRoute("/imoveis")({
  head: () =>
    pageHead(
      "Imóveis e oportunidades | Elane Martins",
      "Explore perfis de imóveis com Elane Martins: primeiro lar, médio e alto padrão e litoral. Consulte as oportunidades reais pelo WhatsApp.",
    ),
  component: PropertiesPage,
});
function PropertiesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Um imóvel para cada momento"
        title="Encontre o seu próximo lugar."
        description="Do primeiro lar a um novo capítulo perto do mar. Vamos encontrar oportunidades que façam sentido para você."
      />
      <PropertiesSection standalone />
      <ProfileSection />
      <FinalCTA />
    </>
  );
}
