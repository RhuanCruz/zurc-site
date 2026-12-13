type Text = { en: string; pt: string };

export type Experience = {
  org: string;
  role: Text;
  period: Text;
  summary: Text;
};

export const experience: Experience[] = [
  {
    org: "Opus Hub",
    role: { en: "Tech lead", pt: "Líder técnico" },
    period: { en: "Apr 2024 – now", pt: "abr 2024 – atual" },
    summary: {
      en: "Led the platform for AI customer-service agents connected to real stores, from design to production: LangGraph agents wired to WhatsApp, Shopify and Tray, on Go and Kotlin services with Kafka and SQS. Cut agent response time by 50%.",
      pt: "Liderei do desenho à produção a plataforma de agentes de atendimento ligados a lojas reais: agentes em LangGraph integrados a WhatsApp, Shopify e Tray, sobre microserviços Go e Kotlin com Kafka e SQS. Reduzi em 50% o tempo de resposta do agente.",
    },
  },
  {
    org: "Freelance",
    role: { en: "Software engineer", pt: "Engenheiro de software" },
    period: { en: "Apr 2023 – now", pt: "abr 2023 – atual" },
    summary: {
      en: "Built LicitaAI, a legal agent in production for a client: a 9-node LangGraph flow with RAG on Qdrant and citation checks against hallucination. For other clients, Go and Node.js APIs, AWS infrastructure with Terraform, and CI/CD.",
      pt: "Construí o LicitaAI, agente jurídico em produção para cliente: fluxo LangGraph em 9 nós com RAG no Qdrant e verificação de citações contra alucinação. Para outros clientes, APIs em Go e Node.js, infraestrutura AWS com Terraform e CI/CD.",
    },
  },
  {
    org: "Atlas Schindler",
    role: { en: "Apprentice, process engineering", pt: "Jovem aprendiz, engenharia de processos" },
    period: { en: "Dec 2021 – Apr 2023", pt: "dez 2021 – abr 2023" },
    summary: {
      en: "Wrote Python scripts to automate engineering routines and built dashboards for operational metrics.",
      pt: "Escrevi scripts Python para automatizar rotinas da engenharia e montei dashboards de métricas operacionais.",
    },
  },
  {
    org: "IFSP",
    role: { en: "Computer Science (incomplete)", pt: "Ciência da Computação (incompleto)" },
    period: { en: "2023 – 2024", pt: "2023 – 2024" },
    summary: {
      en: "Bachelor's in Computer Science, not completed.",
      pt: "Bacharelado em Ciência da Computação, não concluído.",
    },
  },
];
