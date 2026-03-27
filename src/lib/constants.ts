import {
  Code2,
  FileCode2,
  Palette,
  Terminal,
  Globe,
  Braces,
  Heart,
  MessageCircle,
  Lightbulb,
  Users,
  Zap,
  Eye,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ===== Types ===== */
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  githubUrl?: string;
  deployUrl?: string;
  isPlaceholder?: boolean;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}

/* ===== Navigation Links ===== */
export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const;

/* ===== Hard Skills ===== */
export const HARD_SKILLS: Skill[] = [
  { name: "Next.js", icon: Globe },
  { name: "TypeScript", icon: Braces },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Python", icon: Terminal },
  { name: "HTML5", icon: FileCode2 },
  { name: "CSS3", icon: Code2 },
];

/* ===== Soft Skills ===== */
export const SOFT_SKILLS: Skill[] = [
  { name: "Empatia com o Usuário", icon: Heart },
  { name: "Comunicação Clara", icon: MessageCircle },
  { name: "Resolução de Problemas", icon: Lightbulb },
  { name: "Trabalho em Equipe", icon: Users },
  { name: "Proatividade", icon: Zap },
  { name: "Visão de Design", icon: Eye },
];

/* ===== Projects ===== */
export const PROJECTS: Project[] = [
  {
    id: "aura-ai",
    title: "AuraAi",
    description:
      "Plataforma inteligente de IA orientada ao mercado imobiliário. Atua na triagem autônoma de leads via WhatsApp, conectando potenciais clientes à equipe de vendas com um fluxo conversacional altamente otimizado.",
    tags: ["TypeScript", "Hono", "Cloudflare Workers", "Supabase", "WhatsApp API"],
    githubUrl: "https://github.com/VitorLeite00",
    deployUrl: "#",
  },
  {
    id: "site-institucional-1",
    title: "Site Institucional",
    description:
      "Landing page de alta performance projetada arquiteturalmente para maximização de leads imobiliários. Integração de micro-interações persuasivas, tipografia minimalista e otimização total de SEO técnico.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    isPlaceholder: true,
  },
  {
    id: "site-institucional-2",
    title: "Site Institucional Premium",
    description:
      "Dashboard administrativo corporativo (B2B) desenvolvido para gestão robusta. Apresenta um UI Kit exclusivo focado em glassmorphism, painéis interativos ricos e arquitetura state-of-the-art.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "CMS"],
    isPlaceholder: true,
  },
];

/* ===== Social Links ===== */
export const SOCIAL_LINKS = {
  github: "https://github.com/VitorLeite00",
  linkedin: "https://www.linkedin.com/in/vitor-leite",
  email: "mailto:contato@vitorleite.dev",
};

/* ===== About Text ===== */
export const ABOUT_TEXT = `Sou Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNOESTE, com uma trajetória que une experiência sólida em Suporte Técnico e Help Desk em empresas como ImobiBrasil e E-Gestora, habilidades em Design Gráfico com CorelDRAW, e programação com Python, C, HTML e CSS.

Hoje, meu foco total é o Desenvolvimento Front-End, onde aplico minha empatia com o usuário final e minha visão de design diretamente no código — criando interfaces que são não apenas bonitas, mas verdadeiramente funcionais e acessíveis.`;
