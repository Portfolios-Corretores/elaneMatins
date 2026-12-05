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
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
