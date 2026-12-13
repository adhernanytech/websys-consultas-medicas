const { prisma } = require("../config/prisma");

/**
 * Obtém o administrador principal do sistema (o primeiro administrador registado).
 */
async function obterAdminPrincipal(db = prisma) {
  return db.usuarios.findFirst({
    where: {
      tipo: { equals: "admin", mode: "insensitive" },
    },
    orderBy: [{ criado_em: "asc" }, { id: "asc" }],
    select: { id: true },
  });
}

module.exports = { obterAdminPrincipal };
