
import { Candidate, Job } from './types';

export const MOCK_COMPANY_USER = {
  name: 'InovaTech',
  imageUrl: 'https://logo.clearbit.com/microsoft.com',
};

export const MOCK_CANDIDATE_USER: Candidate = {
  id: 100,
  name: 'Carla Dias',
  imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=250&h=250&fit=crop',
  experience: '5 anos de experiência',
  profileSummary: 'Visual, criativa',
  about: 'Designer de UI/UX apaixonada por criar interfaces intuitivas e visualmente atraentes. Experiente em todo o processo de design, desde a pesquisa do usuário até o protótipo final. Buscando uma oportunidade para colaborar em projetos inovadores.',
  vacProfile: { visual: 70, auditory: 20, kinesthetic: 10 },
  skills: { hard: 90, soft: 88, culture: 85, seniority: 80 },
  location: { lat: -23.5505, lng: -46.6333 }, // São Paulo Center
};

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: 1,
    name: 'Ana Souza',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&h=250&fit=crop',
    experience: '3 anos de experiência',
    profileSummary: 'Visual, comunicativa',
    about: 'Designer Gráfico com foco em identidade visual e marketing digital. Habilidade em transformar conceitos em designs impactantes que impulsionam o engajamento. Proficiente em Adobe Creative Suite.',
    vacProfile: { visual: 60, auditory: 30, kinesthetic: 10 },
    skills: { hard: 85, soft: 95, culture: 90, seniority: 70 },
    location: { lat: -23.5613, lng: -46.6565 }, // Paulista Avenue
  },
  {
    id: 2,
    name: 'Pedro Lima',
    imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=250&h=250&fit=crop',
    experience: '2 anos',
    profileSummary: 'Auditivo, analítico',
    about: 'Analista de Marketing Digital orientado a dados, com experiência em SEO, SEM e análise de métricas. Focado em otimizar campanhas para maximizar o ROI e o crescimento da marca.',
    vacProfile: { visual: 20, auditory: 65, kinesthetic: 15 },
    skills: { hard: 90, soft: 70, culture: 75, seniority: 60 },
    location: { lat: -23.5475, lng: -46.6361 }, // Sé
  },
   {
    id: 3,
    name: 'Julia Mendes',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=250&h=250&fit=crop',
    experience: '5 anos',
    profileSummary: 'Cinestésica, proativa',
    about: 'Especialista em Vendas Internas com um histórico comprovado de superação de metas. Excelente em construir relacionamentos com clientes e identificar oportunidades de negócio. Uma comunicadora persuasiva e motivada.',
    vacProfile: { visual: 25, auditory: 25, kinesthetic: 50 },
    skills: { hard: 80, soft: 85, culture: 95, seniority: 85 },
    location: { lat: -23.5869, lng: -46.6823 }, // Faria Lima
  },
];

export const MOCK_JOBS: Job[] = [
  {
    id: 1,
    title: 'Designer Jr',
    company: 'PixelPerfect',
    companyLogoUrl: 'https://logo.clearbit.com/dribbble.com',
    compatibility: 91,
    description: 'Buscamos um Designer Jr criativo e motivado para se juntar à nossa equipe. Você trabalhará em projetos de design de interface, material de marketing e branding, colaborando com uma equipe multidisciplinar para criar experiências visuais incríveis.',
    responsibilities: ['Criar layouts para web e mobile', 'Desenvolver materiais de marketing digital', 'Colaborar com a equipe de produto'],
    requirements: ['Conhecimento em Figma ou Sketch', 'Portfólio com projetos de UI', 'Boa comunicação'],
    location: { lat: -23.5629, lng: -46.6544 }, // near Paulista
  },
  {
    id: 2,
    title: 'Analista de Marketing',
    company: 'GrowthLeap',
    companyLogoUrl: 'https://logo.clearbit.com/hubspot.com',
    compatibility: 87,
    description: 'Estamos à procura de um Analista de Marketing orientado a dados para gerenciar nossas campanhas de mídia paga e SEO. O candidato ideal é apaixonado por métricas, otimização e estratégias de crescimento.',
    responsibilities: ['Gerenciar campanhas de Google Ads e Social Ads', 'Analisar métricas de performance', 'Otimizar o SEO on-page e off-page'],
    requirements: ['Experiência com Google Analytics', 'Conhecimento em SEO', 'Capacidade analítica'],
    location: { lat: -23.588, lng: -46.684 }, // near Faria Lima
  },
  {
    id: 3,
    title: 'Vendas Internas',
    company: 'ConnectSell',
    companyLogoUrl: 'https://logo.clearbit.com/salesforce.com',
    compatibility: 74,
    description: 'Junte-se à nossa equipe de Vendas Internas! Você será responsável por qualificar leads, apresentar nossas soluções e fechar negócios. Buscamos alguém com excelente habilidade de comunicação e persuasão.',
    responsibilities: ['Qualificação de leads (MQLs e SQLs)', 'Realizar demonstrações de produto', 'Negociar e fechar contratos'],
    requirements: ['Experiência em vendas B2B', 'Ótima comunicação verbal e escrita', 'Proatividade e resiliência'],
    location: { lat: -23.551, lng: -46.634 }, // near São Paulo Center
  },
];

export const MOCK_RADAR_DATA = (candidate: Candidate, job: Job) => [
    { subject: 'Hard Skills', A: candidate.skills.hard, fullMark: 100 },
    { subject: 'Soft Skills', A: candidate.skills.soft, fullMark: 100 },
    { subject: 'Cultura', A: job.compatibility, fullMark: 100 }, // Adjusted to use job compatibility for culture alignment
    { subject: 'Senioridade', A: candidate.skills.seniority, fullMark: 100 },
    { subject: 'VAC', A: candidate.vacProfile.visual, fullMark: 100 },
];