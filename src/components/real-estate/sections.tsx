import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  PiArrowRight,
  PiArrowUpRight,
  PiArrowsOut,
  PiBathtub,
  PiBed,
  PiBuildings,
  PiCar,
  PiCheck,
  PiCompass,
  PiHandshake,
  PiHouse,
  PiInstagramLogo,
  PiMapPin,
  PiQuotes,
  PiSealCheck,
  PiShieldCheck,
  PiWaves,
  PiWhatsappLogo,
} from "react-icons/pi";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ContactButton } from "./contact-button";
import { Reveal, Stagger, StaggerItem, WordReveal } from "./reveal";
import clientAndre from "@/assets/client-andre.svg";
import clientCamila from "@/assets/client-camila.svg";
import { media } from "@/lib/site-media";
import { profiles, exampleProperties, exampleInquiry, professional, whatsappUrl } from "@/lib/real-estate";

const profileIcons = {
  home: PiHouse,
  building: PiBuildings,
  waves: PiWaves,
} as const;

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </div>
  );
}

function HeroBackdrop() {
  return (
    <div className="hero-media">
      <img
        className="hero-image"
        src={media.hero}
        alt="Imagem ilustrativa de uma residência contemporânea com piscina e vista para o litoral"
        width={1672}
        height={940}
        fetchPriority="high"
      />
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <>
      <section className="hero">
        <HeroBackdrop />
        <div className="site-container hero-content">
          <motion.div
            className="hero-eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="eyebrow-line" />
            CORRETORA DE IMÓVEIS EM RECIFE-PE
          </motion.div>
          <WordReveal
            className="hero-title"
            lines={[
              { words: ["Seu", "próximo", "imóvel"] },
              { words: ["começa", "com", "a"] },
              { words: ["escolha", "certa."], highlight: true },
            ]}
          />
          <motion.p
            className="hero-description"
            initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.85 }}
          >
            Te ajudo a encontrar o imóvel ideal para você e sua família, seja pelo Minha Casa Minha
            Vida, imóveis de médio e alto padrão ou oportunidades no litoral.
          </motion.p>
          <div className="hero-buttons">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.05 }}
            >
              <ContactButton origin="find">Encontrar meu imóvel</ContactButton>
            </motion.div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.18 }}
            >
              <Button asChild variant="hero" size="cta">
                <a href="#oportunidades">
                  Conhecer oportunidades
                  <PiArrowUpRight />
                </a>
              </Button>
            </motion.div>
          </div>

        </div>
      </section>
    </>
  );
}
export function ProfileSection() {
  return (
    <section className="section">
      <span className="section-ornament tl gold-dot" />
      <div className="site-container">
        <Reveal className="section-heading-center" blur>
          <Eyebrow>Seu momento, seu imóvel</Eyebrow>
          <h2 className="section-title">Qual imóvel combina com você?</h2>
          <p className="section-description">
            Diferentes caminhos. O mesmo cuidado para encontrar o seu lugar.
          </p>
        </Reveal>
        <Stagger className="grid gap-6 md:grid-cols-3" stagger={0.14}>
          {profiles.map((profile) => {
            const Icon = profileIcons[profile.icon];
            return (
              <StaggerItem key={profile.id}>
                <article className="profile-card">
                  <img
                    className="profile-image"
                    src={media[profile.image]}
                    alt={`Imagem ilustrativa de ${profile.title}`}
                    width={710}
                    height={738}
                    loading="lazy"
                  />
                  <div className="profile-overlay" />
                  <div className="profile-body">
                    <div className="profile-icon">
                      <Icon className="size-4" />
                    </div>
                    <div className="profile-label">{profile.label}</div>
                    <h3>{profile.title}</h3>
                    <p>{profile.description}</p>
                    <ContactButton origin={profile.id} variant="hero" arrow>
                      Tenho interesse
                    </ContactButton>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
export function PropertiesSection({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState("all");
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const items = exampleProperties.filter((item) => filter === "all" || item.profile === filter);

  useEffect(() => {
    if (!api) return;
    const sync = () => setCurrent(api.selectedScrollSnap());
    const frame = requestAnimationFrame(() => api.reInit());
    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      cancelAnimationFrame(frame);
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api, items]);

  return (
    <section className={`section ${standalone ? "" : "section-soft"}`} id="oportunidades">
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal>
            <Eyebrow>Oportunidades para você</Eyebrow>
            <h2 className="section-title max-w-xl">
              Encontre o imóvel que
              <br className="hidden sm:block" /> combina com seus planos.
            </h2>
            <p className="section-description">
              Boas oportunidades para diferentes estilos de vida e objetivos.
            </p>
          </Reveal>
          {!standalone && (
            <Reveal delay={0.15}>
              <Button asChild variant="link" className="justify-start px-0 lg:mb-1">
                <Link to="/imoveis">
                  Ver todos os perfis
                  <PiArrowUpRight />
                </Link>
              </Button>
            </Reveal>
          )}
        </div>
        <div
          className="mt-8 flex flex-wrap gap-2"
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
        <p className="my-6 text-[11px] leading-6 text-muted-foreground">
          Vitrine demonstrativa: imagens, nomes e características abaixo são exemplos, não anúncios
          de imóveis disponíveis.
        </p>
        <Carousel
          key={filter}
          setApi={setApi}
          opts={{ align: "start", loop: false }}
          className="w-full"
        >
          <CarouselContent className="-ml-4" aria-live="polite">
            {items.map((property, index) => (
              <CarouselItem
                key={property.id}
                className="basis-[86%] pl-4 sm:basis-[62%] md:basis-[48%] lg:basis-[38%]"
              >
                <Reveal delay={index * 0.08} scale={0.98}>
                  <article className="property-card h-full">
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
                        <PiMapPin className="size-3.5" />
                        Localização a definir · exemplo
                      </div>
                      <div className="property-specs">
                        <span>
                          <PiBed />
                          {property.bedrooms} quartos
                        </span>
                        <span>
                          <PiBathtub />
                          {property.bathrooms} banheiros
                        </span>
                        <span>
                          <PiCar />
                          {property.parking} {property.parking === 1 ? "vaga" : "vagas"}
                        </span>
                        <span>
                          <PiArrowsOut />
                          {property.area} m²
                        </span>
                      </div>
                      <div className="mb-4 mt-5 flex items-center justify-between">
                        <span className="text-sm font-semibold">Valor sob consulta</span>
                        <span className="text-[9px] text-muted-foreground">
                          Perfil demonstrativo
                        </span>
                      </div>
                      <Button asChild variant="gold" size="cta" className="w-full text-xs">
                        <a
                          href={exampleInquiry(property.category)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Consultar disponibilidade
                          <PiArrowUpRight />
                        </a>
                      </Button>
                    </div>
                  </article>
                </Reveal>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="carousel-nav left-2 top-[38%] hidden sm:flex" />
          <CarouselNext className="carousel-nav right-2 top-[38%] hidden sm:flex" />
        </Carousel>
        <div className="carousel-dots" role="tablist" aria-label="Posição da vitrine">
          {items.map((property, index) => (
            <button
              key={property.id}
              type="button"
              className={`carousel-dot ${current === index ? "is-active" : ""}`}
              aria-label={`Ver imóvel ${index + 1}`}
              aria-current={current === index}
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export function AboutSection({ asPageStart = false }: { asPageStart?: boolean }) {
  const Title = asPageStart ? "h1" : "h2";
  return (
    <section className="section">
      <div className="site-container grid items-center gap-12 md:grid-cols-2 lg:gap-20">
        <Reveal x={-36} className="about-image-wrap">
          <span className="about-frame" />
          <span className="about-gold-bar" />
          <img
            className="about-image"
            src={media.portrait}
            alt="Elane Martins, corretora de imóveis"
            width={682}
            height={1024}
            loading={asPageStart ? "eager" : "lazy"}
            fetchPriority={asPageStart ? "high" : undefined}
          />
          <div className="about-seal">
            <PiSealCheck />
            <div>
              <p className="text-xs font-bold">Elane Martins</p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Corretora de Imóveis · CRECI 19753
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal x={36} delay={0.12} blur className="about-copy">
          <Eyebrow>Prazer, Elane Martins</Eyebrow>
          <Title className="section-title">
            Muito mais do que encontrar um imóvel, é ajudar você a realizar planos.
          </Title>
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
          <div className="about-metrics">
            <div>
              <strong>5 anos</strong>
              <span>de experiência</span>
            </div>
            <div>
              <strong>Cuidado</strong>
              <span>Em cada etapa</span>
            </div>
          </div>
          <div className="my-6 flex flex-col gap-3">
            <span className="check-item">
              <PiCheck />
              Atendimento personalizado
            </span>
            <span className="check-item">
              <PiCheck />
              Acompanhamento durante o processo de compra
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="gold" size="cta">
              <a href={whatsappUrl("about")} target="_blank" rel="noopener noreferrer">
                <PiWhatsappLogo aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="cta">
              <a href={professional.instagram} target="_blank" rel="noopener noreferrer">
                <PiInstagramLogo aria-hidden="true" />
                Instagram
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
const differences = [
  {
    icon: PiHandshake,
    title: "Atendimento personalizado",
    text: "Entendo suas necessidades antes de apresentar as melhores oportunidades.",
  },
  {
    icon: PiBuildings,
    title: "Opções para diferentes perfis",
    text: "Do primeiro imóvel ao alto padrão, existem oportunidades para diferentes objetivos.",
  },
  {
    icon: PiCompass,
    title: "Acompanhamento próximo",
    text: "Conte comigo durante as etapas da sua jornada imobiliária.",
  },
  {
    icon: PiShieldCheck,
    title: "Foco na realização",
    text: "Meu objetivo é ajudar você a tomar uma decisão segura e encontrar o imóvel certo.",
  },
];
export function DifferencesSection() {
  return (
    <section className="section border-t border-border">
      <div className="site-container">
        <Reveal className="section-heading-center">
          <Eyebrow>Cuidado em cada etapa</Eyebrow>
          <h2 className="section-title">Por que contar com meu atendimento?</h2>
        </Reveal>
        <Stagger className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {differences.map((item) => (
            <StaggerItem className="difference-item" key={item.title}>
              <div className="difference-icon">
                <item.icon />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
export function FirstHomeSection() {
  return (
    <section className="section first-home-band">
      <div className="site-container grid items-center gap-12 md:grid-cols-2 lg:gap-16">
        <Reveal x={-28}>
          <Eyebrow>Minha Casa Minha Vida</Eyebrow>
          <h2 className="section-title">
            Seu sonho da casa própria pode estar mais perto do que você imagina.
          </h2>
          <p className="mt-5 text-sm leading-7 text-hero-muted">
            Descubra as possibilidades do Minha Casa Minha Vida e encontre um imóvel que combine com
            sua realidade e seus planos.
          </p>
          <Stagger className="my-7 flex flex-col gap-3" delay={0.15} stagger={0.08}>
            {[
              "Orientação na escolha do imóvel.",
              "Atendimento para quem deseja conquistar o primeiro lar.",
              "Ajuda para conhecer as possibilidades de financiamento.",
              "Acompanhamento durante o processo.",
            ].map((text) => (
              <StaggerItem className="check-item" key={text}>
                <PiCheck />
                {text}
              </StaggerItem>
            ))}
          </Stagger>
          <ContactButton origin="firstHome" arrow>
            Quero conquistar minha casa
          </ContactButton>
          <p className="mt-4 text-[10px] leading-5 text-hero-muted">
            Financiamento e condições sujeitos à análise individual.
          </p>
        </Reveal>
        <Reveal x={32} delay={0.12} className="first-home-media">
          <span className="first-home-glow" />
          <img
            src={media["first-home"]}
            className="first-home-image"
            alt="Imagem ilustrativa de uma casa com jardim para o primeiro lar"
            width={710}
            height={738}
            loading="lazy"
          />
          <p className="mt-2 text-right text-[9px] text-hero-muted">Imagem ilustrativa</p>
        </Reveal>
      </div>
    </section>
  );
}

function CoastBackdrop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 3000], [0, 120]);
  return (
    <motion.img
      src={media.coast}
      alt="Imagem ilustrativa do litoral brasileiro com mar azul, coqueiros e residências próximas à praia"
      className="coast-image"
      width={1672}
      height={941}
      loading="lazy"
      {...(!reduce ? { style: { y } } : {})}
    />
  );
}

export function CoastSection() {
  return (
    <section className="coast-section">
      <CoastBackdrop />
      <div className="site-container coast-content">
        <Reveal>
          <div className="hero-eyebrow">
            <PiWaves className="size-4 text-accent" />
            SEU LUGAR PERTO DO MAR
          </div>
        </Reveal>
        <Reveal delay={0.1} blur>
          <h2 className="section-title">
            Viva o melhor
            <br />
            do litoral.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="section-description">
            Encontre oportunidades para morar, investir ou aproveitar momentos especiais perto do
            mar.
          </p>
          <ContactButton origin="coast" arrow className="mt-7 text-xs">
            Explorar oportunidades no litoral
          </ContactButton>
        </Reveal>
      </div>
      <span className="hero-photo-note">Imagem ilustrativa</span>
    </section>
  );
}
const stories = [
  {
    type: "quote" as const,
    quote:
      "Eu não sabia por onde começar. Com o atendimento da Elane, cada etapa ficou mais clara e eu conquistei meu primeiro imóvel com mais tranquilidade.",
    name: "Marina",
    context: "Primeiro imóvel",
    tone: "navy",
  },
  {
    type: "photo" as const,
    src: clientAndre,
    alt: "Ilustração de André, cliente de exemplo",
    quote: "Queria mais conforto sem abrir mão de uma boa localização.",
    name: "André",
    context: "Médio padrão",
  },
  {
    type: "quote" as const,
    quote:
      "Me mostrou opções que combinavam com o que eu buscava, sem pressa e com bastante cuidado.",
    name: "Helena",
    context: "Alto padrão",
    tone: "light",
  },
  {
    type: "photo" as const,
    src: clientCamila,
    alt: "Ilustração de Camila, cliente de exemplo",
    quote: "Encontrei um lugar perto do mar que faz sentido para a minha família.",
    name: "Camila",
    context: "Litoral",
  },
  {
    type: "quote" as const,
    quote: "Fui ouvida desde a primeira conversa. Isso fez toda a diferença na escolha.",
    name: "Rafael",
    context: "Primeiro imóvel",
    tone: "mist",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section">
      <div className="site-container">
        <Reveal className="section-heading-center" blur>
          <Eyebrow>Conexões que fazem a diferença</Eyebrow>
          <h2 className="section-title">Histórias que começam com uma boa escolha.</h2>
          <p className="section-description">
            Cada jornada tem seus planos. Cada atendimento, o seu cuidado.
          </p>
        </Reveal>
        <Stagger className="stories" stagger={0.08}>
          {stories.map((story) =>
            story.type === "quote" ? (
              <StaggerItem
                key={story.name}
                className={`story story-quote is-${story.tone} ${story.tone === "navy" ? "is-feature" : ""}`}
              >
                <PiQuotes aria-hidden="true" />
                <blockquote>
                  <p>{story.quote}</p>
                </blockquote>
                <footer>
                  <strong>{story.name}</strong>
                  <span>{story.context}</span>
                </footer>
              </StaggerItem>
            ) : (
              <StaggerItem key={story.name} className="story story-photo">
                <img src={story.src} alt={story.alt} width={640} height={800} />
                <div className="story-caption">
                  <p>{story.quote}</p>
                  <strong>{story.name}</strong>
                  <span>{story.context}</span>
                </div>
              </StaggerItem>
            ),
          )}
        </Stagger>
        <Reveal scale={0.98}>
          <div className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-5 border-y border-border py-8">
            <PiQuotes className="size-8 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-medium">As próximas histórias podem começar com você.</p>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Este espaço receberá depoimentos reais de clientes, publicados com autorização. Os
                relatos e retratos acima são exemplos ilustrativos.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <svg className="cta-orb one" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" pathLength="1" />
      </svg>
      <svg className="cta-orb two" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" pathLength="1" />
      </svg>
      <div className="site-container">
        <Reveal>
          <div className="cta-rule" />
          <h2 className="section-title">Vamos encontrar o imóvel ideal para você?</h2>
          <p className="section-description">
            Me conte o que você procura. Será um prazer ajudar você a dar o próximo passo.
          </p>
          <ContactButton origin="find">
            Conversar com Elane pelo WhatsApp
            <PiArrowRight />
          </ContactButton>
        </Reveal>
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
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p className="section-description">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
