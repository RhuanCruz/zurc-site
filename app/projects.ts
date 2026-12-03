export type Project = {
  id: string;
  name: string;
  url: string;
  tint: string;
  description: { en: string; pt: string };
};

export const projects: Project[] = [
  {
    id: "kleos",
    name: "Kleos",
    url: "https://usekleos.app",
    tint: "#c7dcff",
    description: {
      en: "UGC-style posts for TikTok and Instagram, written and scheduled by AI agents.",
      pt: "Posts no estilo UGC para TikTok e Instagram, criados e agendados por agentes de IA.",
    },
  },
  {
    id: "licitaai",
    name: "LicitaAI",
    url: "https://licitaai-two.vercel.app",
    tint: "#d9dde6",
    description: {
      en: "A legal agent for public procurement, built with LangGraph and RAG.",
      pt: "Agente jurídico para licitações, feito com LangGraph e RAG.",
    },
  },
  {
    id: "falou",
    name: "Falou",
    url: "https://falou.opusbr.com",
    tint: "#cfe8d2",
    description: {
      en: "A voice assistant and dictation app for Mac.",
      pt: "Assistente por voz e ditado para Mac.",
    },
  },
  {
    id: "luzzi",
    name: "Luzzi",
    url: "https://luzzi.opusbr.com",
    tint: "#f1e6d2",
    description: {
      en: "A daily planner with an AI-kept second brain.",
      pt: "Planner diário com um second brain mantido por IA.",
    },
  },
  {
    id: "zemly",
    name: "Zemly",
    url: "https://www.zemly.com.br",
    tint: "#cde5f5",
    description: {
      en: "An iOS app to track your GLP-1 treatment.",
      pt: "App iOS para acompanhar o tratamento com GLP-1.",
    },
  },
  {
    id: "skinup",
    name: "SkinUp",
    url: "https://skinup.opusbr.com",
    tint: "#f8d9d4",
    description: {
      en: "A skincare app with an AI product scanner.",
      pt: "App de skincare com scanner de produtos por IA.",
    },
  },
  {
    id: "cora",
    name: "Cora Finance",
    url: "https://cora.opusbr.com",
    tint: "#cfe6f7",
    description: {
      en: "Personal finance for iOS.",
      pt: "Finanças pessoais para iOS.",
    },
  },
  {
    id: "equity",
    name: "Equity research agent",
    url: "https://github.com/RhuanCruz/deep-agent-atthena-poc",
    tint: "#dcdcdc",
    description: {
      en: "An open-source proof of concept of an equity research agent.",
      pt: "Prova de conceito open source de um agente de equity research.",
    },
  },
];
