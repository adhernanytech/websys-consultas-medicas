/**
 * Dados oficiais dos serviços disponíveis no Centro Médico Wenji Maka.
 * Fonte: levantamento institucional do Centro Médico Wenji Maka.
 */

export const SERVICOS_CLINICOS_CENTRO = [
  {
    id: "banco-urgencia",
    titulo: "Banco de Urgência",
    regime: "Atendimento 24h",
    urgencia24h: true,
    icon: "activity",
    descricao:
      "Atendimento de pacientes que apresentam situações de doença súbita, acidentes, lesões ou outras condições que necessitam de assistência imediata.",
    itens: [],
  },
  {
    id: "maternidade",
    titulo: "Sala de Parto e Maternidade",
    regime: "Atendimento 24h",
    urgencia24h: true,
    icon: "heart",
    descricao:
      "Cuidados contínuos dedicados à saúde materna, acompanhamento gestacional, parto e pós-parto.",
    itens: [
      "Consultas",
      "Consultas pré-natal",
      "Seguimento à mulher grávida",
      "Planeamento familiar",
      "Consultas pós-parto",
    ],
  },
  {
    id: "consultas-externas",
    titulo: "Consultas Externas",
    regime: "Atendimento programado",
    urgencia24h: false,
    icon: "stethoscope",
    descricao:
      "Consultas médicas e programas especializados de prevenção, diagnóstico e acompanhamento clínico.",
    itens: [
      "Medicina",
      "Pediatria",
      "CETP (Seguimento de doentes com tuberculose)",
      "SATI (Sala de Testagem de VIH)",
      "Nutrição",
      "PAVI (Programa de Vacinação e Puericultura)",
    ],
  },
  {
    id: "farmacia-interna",
    titulo: "Farmácia Interna",
    regime: "Atendimento 24h",
    urgencia24h: true,
    icon: "clipboard",
    descricao:
      "Farmácia interna para atendimento e dispensa segura de medicamentos aos doentes do Centro.",
    itens: [],
  },
  {
    id: "laboratorio",
    titulo: "Laboratório",
    regime: "Atendimento 24h",
    urgencia24h: true,
    icon: "shield",
    descricao:
      "Serviço laboratorial permanente para realização de análises clínicas e apoio ao diagnóstico médico.",
    itens: [],
  },
];

export const SERVICOS_ADMINISTRATIVOS_CENTRO = [
  {
    id: "secretaria",
    titulo: "Secretaria",
    icon: "file",
    descricao:
      "Atendimento ao utente, recepção, encaminhamento e apoio administrativo.",
  },
  {
    id: "recursos-humanos",
    titulo: "Recursos Humanos",
    icon: "users",
    descricao:
      "Gestão e apoio às equipas clínicas, técnicas e operacionais do Centro Médico.",
  },
  {
    id: "seguranca",
    titulo: "Segurança",
    icon: "shield",
    descricao:
      "Protecção contínua das instalações, profissionais, pacientes e visitantes.",
  },
];
