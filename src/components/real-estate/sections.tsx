import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BedDouble,
  Bath,
  CarFront,
  Expand,
  MapPin,
  HeartHandshake,
  Building2,
  Home,
  Waves,
  ShieldCheck,
  Check,
  Handshake,
  Compass,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactButton } from "./contact-button";
import { media } from "@/lib/site-media";
import { profiles, exampleProperties, exampleInquiry } from "@/lib/real-estate";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </div>
  );
}
export function Hero() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={media.hero}
          alt="Imagem ilustrativa de uma residência contemporânea com piscina e vista para o litoral"
          width={1672}
          height={940}
          fetchPriority="high"
        />
        <div className="site-container hero-content reveal">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            ELANE MARTINS · CORRETORA DE IMÓVEIS
          </div>
          <h1 className="hero-title">
            Seu próximo imóvel
            <br className="hidden sm:block" /> começa com a<br className="hidden sm:block" />{" "}
            <span className="text-accent">escolha certa.</span>
          </h1>
          <p className="hero-description">
            Te ajudo a encontrar o imóvel ideal para você e sua família, seja pelo Minha Casa Minha
            Vida, imóveis de médio e alto padrão ou oportunidades no litoral.
          </p>
          <div className="hero-buttons">
            <ContactButton origin="find">Encontrar meu imóvel</ContactButton>
            <Button asChild variant="hero" size="cta">
              <a href="#oportunidades">
                Conhecer oportunidades
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div className="hero-bottom">
            <span className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-accent" />
              CRECI 19753
            </span>
            <span className="h-4 border-l border-hero-foreground/30" />
            <span className="flex items-center gap-2">
              <HeartHandshake className="size-4 text-accent" />
              Atendimento personalizado
            </span>
          </div>
        </div>
        <span className="hero-photo-note">Imagem ilustrativa</span>
      </section>
      <div className="trust-band">
        <div className="site-container grid grid-cols-2 md:grid-cols-3">
          <div className="trust-item">
            <ShieldCheck />
            Segurança em cada escolha
          </div>
          <div className="trust-item md:border-x md:border-border">
            <Handshake />
            Atendimento próximo e humano
          </div>
          <div className="trust-item">
            <Home />
            Imóveis para cada momento da vida
          </div>
        </div>
      </div>
    </>
  );
}
export function ProfileSection() {
  return (
    <section className="section">
      <div className="site-container">
        <div className="section-heading-center">
          <Eyebrow>Seu momento, seu imóvel</Eyebrow>
          <h2 className="section-title">Qual imóvel combina com você?</h2>
          <p className="section-description">
            Diferentes caminhos. O mesmo cuidado para encontrar o seu lugar.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {profiles.map((profile) => (
            <article className="profile-card" key={profile.id}>
              <div className="overflow-hidden">
                <img
                  className="profile-image"
                  src={media[profile.image]}
                  alt={`Imagem ilustrativa de ${profile.title}`}
                  width={710}
                  height={738}
                  loading="lazy"
                />
              </div>
              <div className="profile-body">
                <div className="profile-label">{profile.label}</div>
                <h3>{profile.title}</h3>
                <p>{profile.description}</p>
                <ContactButton origin={profile.id} variant="property" arrow>
                  Tenho interesse
                </ContactButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function PropertiesSection({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState("all");
  const items = exampleProperties.filter((item) => filter === "all" || item.profile === filter);
  return (
    <section className={`section ${standalone ? "" : "section-soft"}`} id="oportunidades">
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <Eyebrow>Oportunidades para você</Eyebrow>
            <h2 className="section-title max-w-xl">
              Encontre o imóvel que
              <br className="hidden sm:block" /> combina com seus planos.
            </h2>
            <p className="section-description">
              Boas oportunidades para diferentes estilos de vida e objetivos.
            </p>
          </div>
          {!standalone && (
            <Button asChild variant="link" className="justify-start px-0 lg:mb-1">
              <Link to="/imoveis">
                Ver todos os perfis
                <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar imóveis por perfil"
        >
          <Button
            variant="ghost"
            className="filter-button"
            data-active={filter === "all"}
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            Todos os perfis
          </Button>
          {profiles.map((profile) => (
            <Button
              key={profile.id}
              variant="ghost"
              className="filter-button"
              data-active={filter === profile.id}
              aria-pressed={filter === profile.id}
              onClick={() => setFilter(profile.id)}
            >
              {profile.short}
            </Button>
          ))}
        </div>
        <p className="my-5 text-[11px] leading-6 text-muted-foreground">
          Vitrine demonstrativa: imagens, nomes e características abaixo são exemplos, não anúncios
          de imóveis disponíveis.
        </p>
        <div className="grid gap-6 md:grid-cols-3" aria-live="polite">
          {items.map((property) => (
            <article className="property-card" key={property.id}>
              <div className="property-image-wrap">
                <img
                  className="property-image"
                  src={media[property.image]}
                  alt={`Exemplo ilustrativo: ${property.category}`}
                  width={710}
                  height={738}
                  loading="lazy"
                />
                <span className="example-badge">IMÓVEL DE EXEMPLO</span>
              </div>
              <div className="property-body">
                <div className="profile-label">{property.category}</div>
                <h3>{property.name}</h3>
                <div className="property-location">
                  <MapPin className="size-3.5" />
                  Localização a definir · exemplo
                </div>
                <div className="property-specs">
                  <span>
                    <BedDouble />
                    {property.bedrooms} quartos
                  </span>
                  <span>
                    <Bath />
                    {property.bathrooms} banheiros
                  </span>
                  <span>
                    <CarFront />
                    {property.parking} {property.parking === 1 ? "vaga" : "vagas"}
                  </span>
                  <span>
                    <Expand />
                    {property.area} m²
                  </span>
                </div>
                <div className="mb-4 mt-5 flex items-center justify-between">
                  <span className="text-sm font-semibold">Valor sob consulta</span>
                  <span className="text-[9px] text-muted-foreground">Perfil demonstrativo</span>
                </div>
                <Button asChild variant="gold" size="cta" className="w-full text-xs">
                  <a
                    href={exampleInquiry(property.category)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Consultar disponibilidade
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function AboutSection() {
  return (
    <section className="section">
      <div className="site-container grid items-center gap-12 md:grid-cols-2 lg:gap-20">
        <div className="about-image-wrap">
          <img
            className="about-image"
            src={media.portrait}
            alt="Elane Martins, corretora de imóveis"
            width={768}
            height={1152}
            loading="lazy"
          />
          <div className="about-seal">
            <BadgeCheck />
            <div>
              <p className="text-xs font-bold">Elane Martins</p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Corretora de Imóveis · CRECI 19753
              </p>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <Eyebrow>Prazer, Elane Martins</Eyebrow>
          <h2 className="section-title">
            Muito mais do que encontrar um imóvel, é ajudar você a realizar planos.
          </h2>
          <p>
            Sou Elane Martins, corretora de imóveis, e meu objetivo é tornar sua jornada de compra
            mais simples, segura e tranquila.
          </p>
          <p>
            Seja para conquistar o primeiro imóvel, encontrar um novo lar para sua família, investir
            em um imóvel de médio ou alto padrão ou descobrir oportunidades no litoral, estou aqui
            para ajudar você em cada etapa.
          </p>
          <p>
            Meu compromisso é entender suas necessidades e encontrar oportunidades que façam sentido
            para seus objetivos.
          </p>
          <div className="my-6 flex flex-col gap-3">
            <span className="check-item">
              <Check />
              Atendimento personalizado
            </span>
            <span className="check-item">
              <Check />
              Acompanhamento durante o processo de compra
            </span>
          </div>
          <ContactButton origin="about" arrow>
            Vamos conversar?
          </ContactButton>
        </div>
      </div>
    </section>
  );
}
const differences = [
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    text: "Entendo suas necessidades antes de apresentar as melhores oportunidades.",
  },
  {
    icon: Building2,
    title: "Opções para diferentes perfis",
    text: "Do primeiro imóvel ao alto padrão, existem oportunidades para diferentes objetivos.",
  },
  {
    icon: Compass,
    title: "Acompanhamento próximo",
    text: "Conte comigo durante as etapas da sua jornada imobiliária.",
  },
  {
    icon: ShieldCheck,
    title: "Foco na realização",
    text: "Meu objetivo é ajudar você a tomar uma decisão segura e encontrar o imóvel certo.",
  },
];
export function DifferencesSection() {
  return (
    <section className="section border-t border-border">
      <div className="site-container">
        <div className="section-heading-center">
          <Eyebrow>Cuidado em cada etapa</Eyebrow>
          <h2 className="section-title">Por que contar com meu atendimento?</h2>
        </div>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {differences.map((item) => (
            <div className="difference-item" key={item.title}>
              <div className="difference-icon">
                <item.icon />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FirstHomeSection() {
  return (
    <section className="section first-home-band">
      <div className="site-container grid items-center gap-12 md:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>Minha Casa Minha Vida</Eyebrow>
          <h2 className="section-title">
            Seu sonho da casa própria pode estar mais perto do que você imagina.
          </h2>
          <p className="mt-5 text-sm leading-7 text-hero-muted">
            Descubra as possibilidades do Minha Casa Minha Vida e encontre um imóvel que combine com
            sua realidade e seus planos.
          </p>
          <div className="my-7 flex flex-col gap-3">
            {[
              "Orientação na escolha do imóvel.",
              "Atendimento para quem deseja conquistar o primeiro lar.",
              "Ajuda para conhecer as possibilidades de financiamento.",
              "Acompanhamento durante o processo.",
            ].map((text) => (
              <span className="check-item" key={text}>
                <Check />
                {text}
              </span>
            ))}
          </div>
          <ContactButton origin="firstHome" arrow>
            Quero conquistar minha casa
          </ContactButton>
          <p className="mt-4 text-[10px] leading-5 text-hero-muted">
            Financiamento e condições sujeitos à análise individual.
          </p>
        </div>
        <div>
          <img
            src={media["first-home"]}
            className="first-home-image"
            alt="Imagem ilustrativa de uma casa com jardim para o primeiro lar"
            width={710}
            height={738}
            loading="lazy"
          />
          <p className="mt-2 text-right text-[9px] text-hero-muted">Imagem ilustrativa</p>
        </div>
      </div>
    </section>
  );
}
export function CoastSection() {
  return (
    <section className="coast-section">
      <img
        src={media.coast}
        alt="Imagem ilustrativa do litoral brasileiro com mar azul, coqueiros e residências próximas à praia"
        className="coast-image"
        width={1672}
        height={941}
        loading="lazy"
      />
      <div className="site-container coast-content">
        <div className="hero-eyebrow">
          <Waves className="size-4 text-accent" />
          SEU LUGAR PERTO DO MAR
        </div>
        <h2 className="section-title">
          Viva o melhor
          <br />
          do litoral.
        </h2>
        <p className="section-description">
          Encontre oportunidades para morar, investir ou aproveitar momentos especiais perto do mar.
        </p>
        <ContactButton origin="coast" arrow className="mt-7 text-xs">
          Explorar oportunidades no litoral
        </ContactButton>
      </div>
      <span className="hero-photo-note">Imagem ilustrativa</span>
    </section>
  );
}
export function TestimonialsSection() {
  return (
    <section className="section">
      <div className="site-container">
        <div className="section-heading-center">
          <Eyebrow>Conexões que fazem a diferença</Eyebrow>
          <h2 className="section-title">Histórias que começam com uma boa escolha.</h2>
          <p className="section-description">
            Cada jornada tem seus planos. Cada atendimento, o seu cuidado.
          </p>
        </div>
        <div className="mx-auto flex max-w-2xl items-start justify-center gap-5 border-y border-border py-7">
          <Quote className="size-8 shrink-0 text-primary/40" />
          <div>
            <p className="text-sm font-medium">As próximas histórias podem começar com você.</p>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              Este espaço receberá depoimentos reais de clientes, publicados com autorização.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="site-container">
        <h2 className="section-title">Vamos encontrar o imóvel ideal para você?</h2>
        <p className="section-description">
          Me conte o que você procura. Será um prazer ajudar você a dar o próximo passo.
        </p>
        <ContactButton origin="find">
          Conversar com Elane pelo WhatsApp
          <ArrowRight />
        </ContactButton>
      </div>
    </section>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="site-container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p className="section-description">{description}</p>
      </div>
    </section>
  );
}
