export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-commerce Eco-Friendly",
    description: "Uma plataforma de vendas focada em produtos sustentáveis, com sistema de carrinho e Checkout.",
    image: "https://picsum.photos/seed/shop/600/400",
    tags: ["React", "Node.js", "Tailwind"],
    link: "https://github.com",
  },
  {
    id: 2,
    title: "Dashboard Financeiro",
    description: "Painel administrativo para controle de gastos pessoais e visualização de investimentos.",
    image: "https://picsum.photos/seed/dashboard/600/400",
    tags: ["TypeScript", "D3.js", "Firebase"],
    link: "https://github.com",
  },
  {
    id: 3,
    title: "App de Clima em Tempo Real",
    description: "Aplicativo que utiliza a API OpenWeather para mostrar previsões detalhadas baseadas na localização.",
    image: "https://picsum.photos/seed/weather/600/400",
    tags: ["JavaScript", "API Rest", "CSS3"],
    link: "https://github.com",
  },
  {
    id: 4,
    title: "Rede Social para Desenvolvedores",
    description: "Uma plataforma para troca de conhecimentos e portfólios entre programadores apaixonados.",
    image: "https://picsum.photos/seed/social/600/400",
    tags: ["Next.js", "PostgreSQL", "Prisma"],
    link: "https://github.com",
  },
];
