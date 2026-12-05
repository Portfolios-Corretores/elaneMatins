import hero from "@/assets/residence-hero.webp.asset.json";
import firstHome from "@/assets/first-home.webp.asset.json";
import premium from "@/assets/premium.webp.asset.json";
import coastHome from "@/assets/coast-home.webp.asset.json";
import coast from "@/assets/coast.webp.asset.json";
import portrait from "@/assets/elane-martins.png.asset.json";
export const media = {
  hero: hero.url,
  "first-home": firstHome.url,
  premium: premium.url,
  "coast-home": coastHome.url,
  coast: coast.url,
  portrait: portrait.url,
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
