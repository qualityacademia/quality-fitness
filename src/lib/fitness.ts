export const business = {
  whatsapp: "+55 51 8158-3300",
  address: "Av. Panamericana, 1156 - Jardim Lindóia, Porto Alegre - RS, 91050-000, Brasil",
  instagram: "https://www.instagram.com/fitnessquality/",
  appointmentBased: true,
  freePassDays: 5,
  email: "qualityacademia@gmail.com",
};

export function whatsappLink(phone: string, message: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const plans = [
  {
    name: "Mensal",
    label: "LIBERDADE PARA COMEÇAR",
    features: ["Acesso livre à musculação", "Acompanhamento profissional", "Sem fidelidade"],
    featured: false,
  },
  {
    name: "Semestral",
    label: "CONSTÂNCIA QUE TRANSFORMA",
    features: [
      "Acesso completo à academia",
      "Avaliação física inclusa",
      "Acompanhamento profissional",
    ],
    featured: true,
  },
  {
    name: "Anual",
    label: "UM COMPROMISSO COM VOCÊ",
    features: ["Melhor custo-benefício", "Acesso completo à academia", "Benefícios exclusivos"],
    featured: false,
  },
];
