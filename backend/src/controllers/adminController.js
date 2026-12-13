<<<<<<< HEAD
const { prisma } = require("../config/prisma");
const { HttpError, parseId } = require("../utils/http");

async function dashboard(_req, res) {
  const hoje = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Luanda",
  }).format(new Date());
  const [
    totalMedicos,
    medicosActivos,
    totalPacientes,
    pacientesActivos,
    totalConsultas,
    consultasPendentes,
    consultasConfirmadas,
    consultasConcluidas,
    consultasCanceladas,
    consultasHoje,
    totalDisponibilidades,
    disponibilidadesLivres,
    totalRegistosClinicos,
    totalAdministradores,
  ] = await Promise.all([
    prisma.medicos.count(),
    prisma.usuarios.count({ where: { tipo: "medico", ativo: true } }),
    prisma.pacientes.count(),
    prisma.usuarios.count({ where: { tipo: "paciente", ativo: true } }),
    prisma.consultas.count(),
    prisma.consultas.count({ where: { estado: "pendente" } }),
    prisma.consultas.count({ where: { estado: "confirmada" } }),
    prisma.consultas.count({ where: { estado: "concluida" } }),
    prisma.consultas.count({ where: { estado: { in: ["cancelada", "rejeitada"] } } }),
    prisma.consultas.count({
      where: {
        estado: { in: ["pendente", "confirmada"] },
        disponibilidade: { data: new Date(`${hoje}T00:00:00.000Z`) },
      },
    }),
    prisma.disponibilidades.count(),
    prisma.disponibilidades.count({ where: { estado: "disponivel" } }),
    prisma.registos_clinicos.count(),
    prisma.usuarios.count({ where: { tipo: "admin" } }),
  ]);

  return res.json({
    dados: {
      totalMedicos,
      totalPacientes,
      totalConsultas,
      totalDisponibilidades,
      medicosActivos,
      pacientesActivos,
      consultasActivas: consultasPendentes + consultasConfirmadas,
      consultasHoje,
      consultasAgendadas: consultasPendentes,
      consultasConfirmadas,
      consultasRealizadas: consultasConcluidas,
      consultasCanceladas,
      medicosComConta: totalMedicos,
      medicosSemConta: 0,
      disponibilidadesLivres,
      totalRegistosClinicos,
      totalAdministradores,
    },
  });
}

async function listarUtilizadores(req, res) {
  const tipo = req.query.tipo;
  const where = tipo ? { tipo: String(tipo).toLowerCase() } : {};

  const usuarios = await prisma.usuarios.findMany({
    where,
    select: {
      id: true,
      nome: true,
      email: true,
      tipo: true,
      ativo: true,
      criado_em: true,
      paciente: {
        select: {
          id: true,
          telefone: true,
        },
      },
      medico: {
        select: {
          id: true,
          especialidade: { select: { nome: true } },
        },
      },
    },
    orderBy: { criado_em: "desc" },
  });

  return res.json({ dados: usuarios });
}

async function alterarEstadoUtilizador(req, res) {
  const id = parseId(req.params.id);
  const utilizador = await prisma.usuarios.update({
    where: { id },
    data: { ativo: req.body.ativo },
    select: { id: true, nome: true, email: true, tipo: true, ativo: true },
  });
  return res.json({ mensagem: "Estado do utilizador actualizado.", dados: utilizador });
}

async function obterConfiguracoes(_req, res) {
  const configuracoes = await prisma.configuracoes_sistema.findUnique({
    where: { chave: "interface_admin" },
    select: { valor: true, actualizado_em: true },
  });
  return res.json({ dados: configuracoes });
}

async function guardarConfiguracoes(req, res) {
  const configuracoes = req.body.configuracoes;
  if (!configuracoes || typeof configuracoes !== "object" || Array.isArray(configuracoes)) {
    throw new HttpError(400, "As configurações devem ser um objecto JSON.");
  }
  const resultado = await prisma.configuracoes_sistema.upsert({
    where: { chave: "interface_admin" },
    create: {
      chave: "interface_admin",
      valor: configuracoes,
      descricao: "Preferências gerais da interface administrativa.",
    },
    update: { valor: configuracoes },
    select: { valor: true, actualizado_em: true },
  });
  return res.json({ mensagem: "Configurações guardadas.", dados: resultado });
}

module.exports = {
  dashboard,
  listarUtilizadores,
  alterarEstadoUtilizador,
  obterConfiguracoes,
  guardarConfiguracoes,
};
=======
const { prisma } = require("../config/prisma");
const { HttpError, parseId } = require("../utils/http");
const { obterAdminPrincipal } = require("../utils/adminPrincipal");

async function dashboard(_req, res) {
  const hoje = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Luanda",
  }).format(new Date());
  const [
    totalMedicos,
    medicosActivos,
    totalPacientes,
    pacientesActivos,
    totalConsultas,
    consultasPendentes,
    consultasConfirmadas,
    consultasConcluidas,
    consultasCanceladas,
    consultasHoje,
    totalDisponibilidades,
    disponibilidadesLivres,
    totalRegistosClinicos,
    totalAdministradores,
  ] = await Promise.all([
    prisma.medicos.count(),
    prisma.usuarios.count({ where: { tipo: "medico", ativo: true } }),
    prisma.pacientes.count(),
    prisma.usuarios.count({ where: { tipo: "paciente", ativo: true } }),
    prisma.consultas.count(),
    prisma.consultas.count({ where: { estado: "pendente" } }),
    prisma.consultas.count({ where: { estado: "confirmada" } }),
    prisma.consultas.count({ where: { estado: "concluida" } }),
    prisma.consultas.count({ where: { estado: { in: ["cancelada", "rejeitada"] } } }),
    prisma.consultas.count({
      where: {
        estado: { in: ["pendente", "confirmada"] },
        disponibilidade: { data: new Date(`${hoje}T00:00:00.000Z`) },
      },
    }),
    prisma.disponibilidades.count(),
    prisma.disponibilidades.count({ where: { estado: "disponivel" } }),
    prisma.registos_clinicos.count(),
    prisma.usuarios.count({ where: { tipo: "admin" } }),
  ]);

  return res.json({
    dados: {
      totalMedicos,
      totalPacientes,
      totalConsultas,
      totalDisponibilidades,
      medicosActivos,
      pacientesActivos,
      consultasActivas: consultasPendentes + consultasConfirmadas,
      consultasHoje,
      consultasAgendadas: consultasPendentes,
      consultasConfirmadas,
      consultasRealizadas: consultasConcluidas,
      consultasCanceladas,
      medicosComConta: totalMedicos,
      medicosSemConta: 0,
      disponibilidadesLivres,
      totalRegistosClinicos,
      totalAdministradores,
    },
  });
}

async function listarUtilizadores(req, res) {
  const tipo = req.query.tipo;
  const where = tipo ? { tipo: String(tipo).toLowerCase() } : {};

  const [usuarios, adminPrincipal] = await Promise.all([
    prisma.usuarios.findMany({
      where,
      select: {
        id: true,
        nome: true,
        email: true,
        tipo: true,
        ativo: true,
        criado_em: true,
        paciente: {
          select: {
            id: true,
            telefone: true,
          },
        },
        medico: {
          select: {
            id: true,
            especialidade: { select: { nome: true } },
          },
        },
      },
      orderBy: { criado_em: "desc" },
    }),
    obterAdminPrincipal(),
  ]);

  const adminPrincipalId = adminPrincipal ? String(adminPrincipal.id) : null;
  const dados = usuarios.map((usuario) => ({
    ...usuario,
    isPrincipal: Boolean(adminPrincipal && usuario.id === adminPrincipal.id),
  }));

  return res.json({ dados, adminPrincipalId });
}

async function alterarEstadoUtilizador(req, res) {
  const id = parseId(req.params.id);
  const actorId = parseId(req.utilizador.id, "utilizador");
  const novoEstado = Boolean(req.body.ativo);

  const [alvo, adminPrincipal] = await Promise.all([
    prisma.usuarios.findUnique({
      where: { id },
      select: { id: true, tipo: true, ativo: true },
    }),
    obterAdminPrincipal(),
  ]);

  if (!alvo) {
    throw new HttpError(404, "Utilizador não encontrado.");
  }

  const tipoAlvo = String(alvo.tipo || "").toLowerCase();
  const eProprio = alvo.id === actorId;
  const actorEPrincipal = Boolean(adminPrincipal && actorId === adminPrincipal.id);

  if (eProprio && !novoEstado) {
    throw new HttpError(403, "Não pode desactivar a sua própria conta.");
  }

  if (tipoAlvo === "admin" && !eProprio && !actorEPrincipal) {
    throw new HttpError(
      403,
      novoEstado
        ? "Apenas o administrador principal pode activar outros administradores."
        : "Apenas o administrador principal pode desactivar outros administradores."
    );
  }

  const utilizador = await prisma.usuarios.update({
    where: { id },
    data: { ativo: novoEstado },
    select: { id: true, nome: true, email: true, tipo: true, ativo: true },
  });
  return res.json({ mensagem: "Estado do utilizador actualizado.", dados: utilizador });
}

async function obterConfiguracoes(_req, res) {
  const configuracoes = await prisma.configuracoes_sistema.findUnique({
    where: { chave: "interface_admin" },
    select: { valor: true, actualizado_em: true },
  });
  return res.json({ dados: configuracoes });
}

async function guardarConfiguracoes(req, res) {
  const configuracoes = req.body.configuracoes;
  if (!configuracoes || typeof configuracoes !== "object" || Array.isArray(configuracoes)) {
    throw new HttpError(400, "As configurações devem ser um objecto JSON.");
  }
  const resultado = await prisma.configuracoes_sistema.upsert({
    where: { chave: "interface_admin" },
    create: {
      chave: "interface_admin",
      valor: configuracoes,
      descricao: "Preferências gerais da interface administrativa.",
    },
    update: { valor: configuracoes },
    select: { valor: true, actualizado_em: true },
  });
  return res.json({ mensagem: "Configurações guardadas.", dados: resultado });
}

module.exports = {
  dashboard,
  listarUtilizadores,
  alterarEstadoUtilizador,
  obterConfiguracoes,
  guardarConfiguracoes,
};
>>>>>>> 8c48ac4 (melhorias no front e back)
