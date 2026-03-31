

import { Desarrollador, PullRequest } from "../types";

//1.4 clasificar PR
export const clasificarPR = (pr: PullRequest): string => {
  const cambios = pr.lineasAgregadas + pr.lineasEliminadas;

  if (cambios <= 50) {
    return "Pequeño";
  }

  if (cambios <= 200) {
    return "Mediano";
  }

  return "Grande";
};


//2.4 obtener PRs sin revisores

export const obtenerPRsSinRevisores = (
  prs: PullRequest[]
): PullRequest[] => {
  return prs.filter((pr) => {
    return pr.revisores.length === 0;
  });
};


//3.3 PR aprobado con revisores
export const esPRAprobadoConRevisores = (pr: PullRequest): boolean =>
  pr.estado === "aprobado" && pr.revisores.length > 0;

//5.2 generar alertas PRs
export function generarAlertasPRs(
  prs: PullRequest[],
  devs: Desarrollador[]
): string[] {
  const alertas: string[] = [];

  // 1. PRs abiertos sin revisores
  prs.forEach((pr) => {
    if (pr.estado === "abierto" && pr.revisores.length === 0) {
      alertas.push(`PR abierto sin revisores: ${pr.titulo}`);
    }
  });

  // 2. PRs aprobados muy grandes (>300 líneas)
  prs.forEach((pr) => {
    const totalCambios = pr.lineasAgregadas + pr.lineasEliminadas;

    if (pr.estado === "aprobado" && totalCambios > 300) {
      alertas.push(`PR aprobado muy grande: ${pr.titulo}`);
    }
  });

  // 3. PRs cuyo autor no está disponible
  prs.forEach((pr) => {
    const autor = devs.find((dev) => dev.id === pr.idAutor);

    if (autor && autor.disponible === false) {
      alertas.push(`PR con autor no disponible: ${pr.titulo}`);
    }
  });

  return alertas;
}