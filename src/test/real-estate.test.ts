import { describe, expect, it } from "vitest";
import { professional, whatsappUrl, messages, exampleInquiry } from "@/lib/real-estate";

describe("Professional contact rules", () => {
  it("sends WhatsApp contacts to the supplied phone number", () => {
    expect(new URL(whatsappUrl()).pathname).toBe("/5581998720333");
  });
  it("uses the supplied registration number", () => {
    expect(professional.registration).toBe("19753");
  });
  it("uses the supplied email address", () => {
    expect(professional.email).toBe("elanecoleta@gmail.com");
  });
  it("uses the supplied Instagram profile", () => {
    expect(professional.instagram).toBe("https://www.instagram.com/corretoraelanemartins/");
  });
  it("sends distinct messages for each property profile", () => {
    const first = new URL(whatsappUrl("firstHome")).searchParams.get("text");
    const premium = new URL(whatsappUrl("premium")).searchParams.get("text");
    const coast = new URL(whatsappUrl("coast")).searchParams.get("text");
    expect(first).toContain("Minha Casa Minha Vida");
    expect(premium).toContain("médio e alto padrão");
    expect(coast).toContain("litoral");
    expect(new Set([first, premium, coast]).size).toBe(3);
  });
  it("preserves the required floating button message", () => {
    expect(new URL(whatsappUrl()).searchParams.get("text")).toBe(
      "Olá, Elane! Acessei seu site e gostaria de conhecer as oportunidades de imóveis disponíveis.",
    );
  });
  it("requests real properties instead of implying the example is for sale", () => {
    const text = new URL(exampleInquiry("Imóveis no Litoral")).searchParams.get("text");
    expect(text).toContain("exemplo");
    expect(text).toContain("imóveis reais");
    expect(text).toContain("Imóveis no Litoral");
    expect(messages.firstHome).not.toContain("aprovado");
  });
});
