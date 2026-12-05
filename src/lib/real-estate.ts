export const professional = {
  name: "Elane Martins",
  registration: "19753",
  phone: "5581998720333",
  phoneDisplay: "(81) 99872-0333",
  email: "elanecoleta@gmail.com",
  instagram: "https://www.instagram.com/corretoraelanemartins/",
};

export const messages = {
  general:
    "Olá, Elane! Acessei seu site e gostaria de conhecer as oportunidades de imóveis disponíveis.",
  find: "Olá, Elane! Quero encontrar o imóvel ideal para mim e minha família. Podemos conversar?",
  firstHome:
    "Olá, Elane! Tenho interesse em imóveis do Minha Casa Minha Vida e gostaria de conhecer as possibilidades para o meu perfil.",
  premium:
    "Olá, Elane! Tenho interesse em imóveis de médio e alto padrão. Gostaria de conhecer as oportunidades disponíveis.",
  coast:
    "Olá, Elane! Tenho interesse em imóveis no litoral para morar ou investir. Quais oportunidades estão disponíveis?",
  about:
    "Olá, Elane! Conheci sua atuação pelo site e gostaria da sua ajuda na compra de um imóvel.",
};
export type ContactOrigin = keyof typeof messages;
export function whatsappUrl(origin: ContactOrigin = "general") {
  return `https://wa.me/${professional.phone}?text=${encodeURIComponent(messages[origin])}`;
}
export function exampleInquiry(category: string) {
  return `https://wa.me/${professional.phone}?text=${encodeURIComponent(`Olá, Elane! Vi o exemplo de ${category} no seu site e gostaria de conhecer imóveis reais desse perfil e consultar a disponibilidade.`)}`;
}

export const profiles = [
  {
    id: "firstHome",
    title: "Minha Casa Minha Vida",
    short: "Primeiro imóvel",
    description:
      "Realize o sonho da casa própria com condições que podem se encaixar no seu orçamento.",
    image: "first-home",
    label: "O SEU PRIMEIRO LAR",
    icon: "home",
  },
  {
    id: "premium",
    title: "Médio e Alto Padrão",
    short: "Médio e alto padrão",
    description:
      "Encontre imóveis que combinam conforto, sofisticação, localização e qualidade de vida.",
    image: "premium",
    label: "UM NOVO JEITO DE VIVER",
    icon: "building",
  },
  {
    id: "coast",
    title: "Imóveis no Litoral",
    short: "Litoral",
    description:
      "Descubra oportunidades para morar, investir ou aproveitar o melhor da vida perto do mar.",
    image: "coast-home",
    label: "MAIS PERTO DO MAR",
    icon: "waves",
  },
] as const;
export const exampleProperties = [
  {
    id: 1,
    profile: "firstHome",
    name: "Um lugar para começar",
    category: "Minha Casa Minha Vida",
    image: "first-home",
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    area: 52,
  },
  {
    id: 2,
    profile: "premium",
    name: "Conforto em cada detalhe",
    category: "Médio e Alto Padrão",
    image: "premium",
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: 118,
  },
  {
    id: 3,
    profile: "coast",
    name: "Seu refúgio perto do mar",
    category: "Imóveis no Litoral",
    image: "coast-home",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    area: 160,
  },
] as const;
