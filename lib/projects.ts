import { IconType } from 'react-icons';
import { SiJavascript, SiTypescript, SiHtml5, SiCss3 } from 'react-icons/si';
import { FaReact, FaPython, FaGitAlt, FaBroadcastTower } from 'react-icons/fa';

export interface Project {
    id: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    imageSrc: string;
    galleryImages: string[];
    technologies: { name: string; icon: IconType; color: string }[];
    link?: string;
}

export const projects: Project[] = [
    {
        id: "tamara-rommanel",
        title: "Tâmara Rommanel",
        shortDescription: "Projeto Web - teste pessoal - JS, HTML, CSS",
        fullDescription: "Um projeto pessoal desenvolvido para praticar e demonstrar habilidades em tecnologias web fundamentais. O site apresenta um layout limpo e responsivo para uma consultora Rommanel.",
        imageSrc: "/images/TamRommanel.png",
        galleryImages: ["/images/TamRommanel.png", "/images/TamRommanel2.png", "/images/TamRommanel3.png"],
        technologies: [
            { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
            { name: "HTML", icon: SiHtml5, color: "text-orange-500" },
            { name: "CSS", icon: SiCss3, color: "text-blue-400" },
        ],
        link: "#",
    },
    {
        id: "batata-quente",
        title: "Projeto Acadêmico",
        shortDescription: "Aplicação Web - projeto acadêmico - JS, HTML, CSS",
        fullDescription: "Aplicação desenvolvida como parte de um projeto acadêmico, focando em interatividade e lógica de programação usando JavaScript puro.",
        imageSrc: "/images/BatataQuente.png",
        galleryImages: ["/images/BatataQuente.png", "/images/BatataQuente2.png", "/images/BatataQuente3.png"],
        technologies: [
            { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
            { name: "HTML", icon: SiHtml5, color: "text-orange-500" },
            { name: "CSS", icon: SiCss3, color: "text-blue-400" },
        ],
        link: "#",
    },
    {
        id: "calc-investimento",
        title: "Calculadora de Investimento",
        shortDescription: "Atuação na empresa JetSales Brasil - Requisitos e Projeção",
        fullDescription: "Responsável pelo estudo de requisitos e projeção funcional de uma calculadora de investimento, desenvolvida para antecipar simulações de planos personalizados para clientes, otimizando a atuação da equipe de vendas da JetSales.",
        imageSrc: "/images/CalcInvestimento.png",
        galleryImages: ["/images/CalcInvestimento.png", "/images/CalcInvestimento2.png"],
        technologies: [
            { name: "N8N", icon: FaBroadcastTower, color: "text-pink-500" },
            { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
        ],
        link: "#",
    },
    {
        id: "cadastro-orcamento",
        title: "Cadastro de Orçamentos",
        shortDescription: "Atuação na empresa JetSales Brasil - Otimização",
        fullDescription: "Melhorias no cadastro de orçamentos e integrações, com mais flexibilidade no preenchimento, automação de campanhas e otimização do fluxo de leads.",
        imageSrc: "/images/CadastroOrcamento.png",
        galleryImages: ["/images/CadastroOrcamento.png", "/images/CadastroOrcamento2.png", "/images/TelaForms.png"],
        technologies: [
            { name: "N8N", icon: FaBroadcastTower, color: "text-pink-500" },
            { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
        ],
        link: "#",
    },
];
