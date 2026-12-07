import { PiArrowUpRight, PiWhatsappLogo } from "react-icons/pi";
import { Button } from "@/components/ui/button";
import { whatsappUrl, type ContactOrigin } from "@/lib/real-estate";

export function ContactButton({
  children,
  origin = "general",
  variant = "gold",
  className = "",
  arrow = false,
}: {
  children: React.ReactNode;
  origin?: ContactOrigin;
  variant?: "gold" | "hero" | "property";
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Button asChild variant={variant} size="cta" className={className}>
      <a href={whatsappUrl(origin)} target="_blank" rel="noopener noreferrer">
        {!arrow && <PiWhatsappLogo aria-hidden="true" />}
        {children}
        {arrow && <PiArrowUpRight aria-hidden="true" />}
      </a>
    </Button>
  );
}
