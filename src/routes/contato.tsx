import { createFileRoute } from "@tanstack/react-router";
import {
  PiArrowUpRight,
  PiEnvelopeSimple,
  PiInstagramLogo,
  PiSealCheck,
  PiWhatsappLogo,
} from "react-icons/pi";
import { Button } from "@/components/ui/button";
import { PageIntro, ProfileSection } from "@/components/real-estate/sections";
import { ContactButton } from "@/components/real-estate/contact-button";
import { professional, whatsappUrl } from "@/lib/real-estate";
import { pageHead, media } from "@/lib/site-media";
export const Route = createFileRoute("/contato")({
  head: () =>
    pageHead(
      "Contato | Fale com Elane Martins",
      "Fale com Elane Martins pelo WhatsApp (81) 99872-0333, e-mail ou Instagram. Conte seus planos e encontre o imóvel ideal. CRECI 19753.",
    ),
  component: ContactPage,
});
function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Seu próximo passo começa aqui"
        title="Vamos conversar sobre seus planos?"
        description="Me conte o que você procura. Será um prazer ajudar você a encontrar o imóvel ideal."
      />
      <section className="section">
        <div className="site-container grid items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <img
                src={media.portrait}
                alt="Elane Martins"
                className="h-20 w-20 rounded-full object-cover object-top"
                width={80}
                height={80}
              />
              <div>
                <h2 className="text-2xl font-bold">Elane Martins</h2>
                <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <PiSealCheck className="size-4" />
                  Corretora de Imóveis · CRECI 19753
                </p>
              </div>
            </div>
            <p className="mb-7 max-w-md text-sm leading-8 text-muted-foreground">
              Seu primeiro lar, um imóvel para a família ou uma oportunidade no litoral: estou aqui
              para entender seus objetivos e acompanhar você nessa escolha.
            </p>
            <ContactButton origin="find">Conversar pelo WhatsApp</ContactButton>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {[
              {
                icon: PiWhatsappLogo,
                label: "WhatsApp",
                value: professional.phoneDisplay,
                href: whatsappUrl(),
              },
              {
                icon: PiEnvelopeSimple,
                label: "E-mail",
                value: professional.email,
                href: `mailto:${professional.email}`,
              },
              {
                icon: PiInstagramLogo,
                label: "Instagram",
                value: "@corretoraelanemartins",
                href: professional.instagram,
              },
            ].map((item) => (
              <div
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6"
                key={item.label}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <item.icon className="size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="mb-1 text-[10px] font-semibold uppercase text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="break-words text-sm font-medium">{item.value}</p>
                  </div>
                </div>
                <Button asChild variant="ghost" size="icon">
                  <a
                    href={item.href}
                    target={item.label === "E-mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${item.label}`}
                  >
                    <PiArrowUpRight />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProfileSection />
    </>
  );
}
