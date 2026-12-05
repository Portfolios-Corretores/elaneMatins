import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, Instagram, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactButton } from "./contact-button";
import { professional, whatsappUrl } from "@/lib/real-estate";

const navigation = [
  { to: "/", label: "Início" },
  { to: "/imoveis", label: "Imóveis" },
  { to: "/minha-atuacao", label: "Minha atuação" },
  { to: "/sobre-mim", label: "Sobre mim" },
  { to: "/contato", label: "Contato" },
] as const;

export function Brand() {
  return (
    <Link to="/" aria-label="Elane Martins — início" className="brand-link">
      <svg className="brand-mark shrink-0" viewBox="0 0 44 48" fill="none" aria-hidden="true">
        <path
          d="M3 21 22 4l19 17M7 18v25h30V18M16 43V26h12v17M2 47h40"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="m14 20 8-7 8 7" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <div className="min-w-0">
        <div className="brand-name">ELANE MARTINS</div>
        <div className="brand-subtitle">CORRETORA DE IMÓVEIS | CRECI 19753</div>
      </div>
    </Link>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overlay = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only">
        Ir para o conteúdo
      </a>
      <header className={`site-header ${overlay ? "is-overlay" : "is-solid"}`}>
        <div className="site-container grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:flex lg:justify-between">
          <Brand />
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} activeOptions={{ exact: true }} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden shrink-0 lg:block">
            <ContactButton className="header-cta text-xs" arrow>
              Fale comigo
            </ContactButton>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Navegação mobile"
              className="mobile-nav flex flex-col"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              {...(!reduce ? { exit: { opacity: 0, height: 0 } } : {})}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="nav-link"
                  activeOptions={{ exact: true }}
                >
                  {item.label}
                </Link>
              ))}
              <ContactButton className="mt-4">Fale comigo</ContactButton>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="footer-copy mt-5 max-w-xs text-xs leading-7">
              Seu próximo imóvel começa com uma conversa.
              <br />
              Atendimento próximo, escolhas com confiança.
            </p>
          </div>
          <div>
            <h3 className="mb-5">Vamos conversar</h3>
            <div className="flex flex-col items-start gap-4">
              <a
                className="footer-link"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                {professional.phoneDisplay}
              </a>
              <a className="footer-link" href={`mailto:${professional.email}`}>
                <Mail />
                {professional.email}
              </a>
              <a
                className="footer-link"
                href={professional.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram />
                @corretoraelanemartins
              </a>
            </div>
          </div>
          <div>
            <h3 className="mb-5">Encontre seu caminho</h3>
            <nav aria-label="Navegação do rodapé" className="grid grid-cols-2 gap-4">
              {navigation.slice(1).map((item) => (
                <Link key={item.to} to={item.to} className="footer-link">
                  {item.label}
                  <ArrowUpRight className="shrink-0" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="footer-bottom mt-12 grid gap-3 pt-6 text-[10px] leading-5 md:grid-cols-[1fr_auto]">
          <p>© {new Date().getFullYear()} Elane Martins | Corretora de Imóveis | CRECI 19753</p>
          <p>Imagens de imóveis ilustrativas. Ofertas mediante consulta.</p>
        </div>
      </div>
    </footer>
  );
}
export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com Elane pelo WhatsApp"
      title="Conversar pelo WhatsApp"
    >
      <MessageCircle strokeWidth={1.7} />
    </a>
  );
}
