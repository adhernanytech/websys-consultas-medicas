const { prisma } = require("../src/config/prisma");

const ESPECIALIDADES_OFICIAIS = [
  {
    nome: "Medicina",
    descricao:
      "Consultas externas de clínica geral e acompanhamento médico contínuo.",
  },
  {
    nome: "Pediatria",
    descricao:
      "Consultas externas dedicadas à saúde infantil e ao desenvolvimento da criança.",
  },
  {
    nome: "Nutrição",
    descricao:
      "Consultas externas de avaliação nutricional e orientação alimentar clínica.",
  },
  {
    nome: "Maternidade / Obstetrícia",
    descricao:
      "Sala de parto e maternidade 24h: consultas, pré-natal, seguimento à mulher grávida, planeamento familiar e consultas pós-parto.",
  },
  {
    nome: "CETP (Seguimento de Doentes com Tuberculose)",
    descricao:
      "Acompanhamento clínico e monitorização terapêutica de pacientes com tuberculose.",
  },
  {
    nome: "SATI (Sala de Testagem de VIH)",
    descricao:
      "Aconselhamento, testagem confidencial e acompanhamento inicial em VIH.",
  },
  {
    nome: "PAVI (Vacinação e Puericultura)",
    descricao:
      "Programa de Vacinação e Puericultura para imunização e vigilância infantil.",
  },
];

/**
 * Regista as especialidades médicas oficiais do Centro Médico Wenji Maka
 * de forma idempotente, preservando descrições já editadas pelo administrador.
 */
async function seedEspecialidades() {
  let criadas = 0;
  let existentes = 0;

  for (const item of ESPECIALIDADES_OFICIAIS) {
    const jaExiste = await prisma.especialidades.findUnique({
      where: { nome: item.nome },
      select: { id: true, descricao: true },
    });

    if (jaExiste) {
      if (!jaExiste.descricao && item.descricao) {
        await prisma.especialidades.update({
          where: { id: jaExiste.id },
          data: { descricao: item.descricao },
        });
      }
      existentes += 1;
    } else {
      await prisma.especialidades.create({
        data: {
          nome: item.nome,
          descricao: item.descricao,
          ativo: true,
        },
      });
      criadas += 1;
    }
  }

  console.log(
    `Especialidades processadas: ${criadas} criada(s), ${existentes} já existente(s).`
  );
}

async function main() {
  try {
    await seedEspecialidades();
  } catch (error) {
    console.error("Erro ao popular especialidades:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
