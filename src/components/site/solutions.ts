import cardapio from "@/assets/app-cardapio.jpg";
import agendamento from "@/assets/app-agendamento.jpg";
import oficina from "@/assets/app-oficina.jpg";

export type Solution = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  features: string[];
  audience: string;
};

export const solutions: Solution[] = [
  {
    slug: "cardapio-digital",
    title: "Cardápio Digital & Delivery",
    tag: "Restaurantes · Lanchonetes · Pizzarias",
    description:
      "Seu cardápio com fotos, carrinho e pedido direto no WhatsApp ou no painel — sem taxa por pedido.",
    image: cardapio,
    features: ["QR Code na mesa", "Pedidos por WhatsApp", "Gestão de estoque e preços"],
    audience: "Delivery, bares, hamburguerias e açaíterias",
  },
  {
    slug: "agendamento-saloes",
    title: "Agendamento para Salões",
    tag: "Salões · Barbearias · Estética",
    description:
      "Clientes escolhem horário e profissional sozinhos. Lembretes automáticos reduzem faltas.",
    image: agendamento,
    features: ["Agenda online 24h", "Lembretes automáticos", "Controle por profissional"],
    audience: "Cabeleireiros, barbearias, manicures e clínicas de estética",
  },
  {
    slug: "ordens-de-servico",
    title: "Ordens de Serviço para Oficinas",
    tag: "Oficinas · Borracharias · Auto Center",
    description:
      "Abra, acompanhe e feche ordens de serviço pelo celular, com histórico de cada veículo.",
    image: oficina,
    features: ["OS com fotos e checklist", "Orçamento enviado ao cliente", "Histórico por placa"],
    audience: "Oficinas mecânicas, borracharias, lava-rápidos e auto centers",
  },
];
