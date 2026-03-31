// src/services/bug_service.ts

import { Bug, Desarrollador, EstadoBug } from "../types";

//1.3 retorna true si el bug es importante
export function esBugImportante(bug: Bug): boolean {
  const prioridadAlta =
    bug.prioridad === "alta" || bug.prioridad === "crítica";

  const noResuelto =
    bug.estado !== "resuelto" && bug.estado !== "cerrado";

  const ambienteValido =
    bug.ambiente === "staging" || bug.ambiente === "producción";

  return prioridadAlta && noResuelto && ambienteValido;
}

//2.2 filtrar bugs por estado
export const filtrarBugsPorEstado = (
  bugs: Bug[],
  estado: EstadoBug
): Bug[] => {
  return bugs.filter((bug) => {
    return bug.estado === estado;
  });
};


//2.3 obtener bugs por desarrollador    
export const obtenerBugsPorDev = (
  bugs: Bug[],
  idDev: number
): Bug[] => {
  return bugs.filter((bug) => {
    return bug.idAsignado === idDev;
  });
};


//3.2 formatear titulo bug
export const formatearTituloBug = (bug: Bug): string =>
  bug.prioridad === "crítica"
    ? bug.titulo.toUpperCase()
    : bug.titulo;

//4.2 contar bugs por estado
export function contarBugsPorEstado(bugs: Bug[]) {
const abiertos = bugs.filter((bug) => {
    return bug.estado === "abierto";
}).length;

const enRevision = bugs.filter((bug) => {
    return bug.estado === "en revisión";
}).length;

const resueltos = bugs.filter((bug) => {
    return bug.estado === "resuelto";
}).length;

const cerrados = bugs.filter((bug) => {
    return bug.estado === "cerrado";
}).length;

return {
    abiertos,
    enRevision,
    resueltos,
    cerrados
};
}

//5.1 generar alertas bugs

export function generarAlertasBugs(
  bugs: Bug[],
  devs: Desarrollador[]
): string[] {
  const alertas: string[] = [];

  //  1. Bugs críticos abiertos en producción
  bugs.forEach((bug) => {
    if (
      bug.prioridad === "crítica" &&
      bug.estado === "abierto" &&
      bug.ambiente === "producción"
    ) {
      alertas.push(`Bug crítico en producción: ${bug.titulo}`);
    }
  });

  //  2. Bugs no reproducibles abiertos
  bugs.forEach((bug) => {
    if (bug.estado === "abierto" && bug.reproducible === false) {
      alertas.push(`Bug no reproducible: ${bug.titulo}`);
    }
  });

  // 3. Devs con muchos bugs abiertos (>2)
  devs.forEach((dev) => {
    const abiertos = bugs.filter((bug) => {
      return bug.idAsignado === dev.id && bug.estado === "abierto";
    }).length;

    if (abiertos > 2) {
      alertas.push(`Dev con muchos bugs abiertos: ${dev.nombre}`);
    }
  });

  //  4. Bugs en revisión con dev no disponible
  bugs.forEach((bug) => {
    if (bug.estado === "en revisión") {
      const dev = devs.find((d) => d.id === bug.idAsignado);

      if (dev && dev.disponible === false) {
        alertas.push(
          `Bug en revisión con dev no disponible: ${bug.titulo}`
        );
      }
    }
  });

  return alertas;
}

