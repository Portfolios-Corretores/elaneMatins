import hero from "@/assets/residence-hero.webp";
import firstHome from "@/assets/first-home.webp";
import premium from "@/assets/premium.webp";
import coastHome from "@/assets/coast-home.webp";
import coast from "@/assets/coast.webp";
import portrait from "@/assets/elane-martins.webp";
export const media = {
  hero,
  "first-home": firstHome,
  premium,
  "coast-home": coastHome,
  coast,
  portrait,
};
const sharePortrait = "/elane-martins.webp";

async function requestOrigin() {
  if (typeof window !== "undefined") return window.location.origin;
  try {
    const { getRequestUrl } = await import("@tanstack/start-server-core");
    return getRequestUrl({ xForwardedHost: true }).origin;
  } catch {
    return "";
  }
}

export async function pageHead(title: string, description: string) {
  const image = `${await requestOrigin()}${sharePortrait}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: "Elane Martins, corretora de imóveis" },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:width", content: "682" },
      { property: "og:image:height", content: "1024" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: "Elane Martins, corretora de imóveis" },
    ],
  };
}
