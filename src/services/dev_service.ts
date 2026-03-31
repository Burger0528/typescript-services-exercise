
import { Bug, Desarrollador, PullRequest, ResumenDev } from "../types";

// 1.1 traer un desarrollador 
export function presentarDev(dev: Desarrollador): string {
  const nivel = dev.nivel.toUpperCase();
  const nombre = dev.nombre;
  const rol = dev.rol;
  const disponible = dev.disponible ? "Disponible" : "No disponible";

  return nivel + " - " + nombre + " - " + rol + " - " + disponible;
}

//2.1 filtrar desarrolladores disponibles

export const filtrarDisponibles = (devs: Desarrollador[]): Desarrollador[] => {
  return devs.filter((dev) => {
    return dev.disponible === true;
  });
};


//2.5 buscar desarrolladores por tecnologia

export const buscarPorTecnologia = (
  devs: Desarrollador[],
  tecnologia: string
): Desarrollador[] => {
  return devs.filter((dev) => {
    return dev.stack.includes(tecnologia);
  });
};

//3.1 senior o lead
export const esSeniorOLead = (dev: Desarrollador): boolean =>
  dev.nivel === "senior" || dev.nivel === "lead";

//3.4 obtener nombre por id
export const obtenerNombrePorId = (
  devs: Desarrollador[],
  id: number
): string =>
  devs.find((dev) => dev.id === id)?.nombre || "Desarrollador no encontrado";

//4.1 construir resumen dev 
export function construirResumenDev(
  dev: Desarrollador,
  bugs: Bug[],
  prs: PullRequest[]
): ResumenDev {
  const bugsAsignados = bugs.filter((bug) => {
    return bug.idAsignado === dev.id;
  });

  const bugsResueltos = bugsAsignados.filter((bug) => {
    return bug.estado === "resuelto";
  });

  const prsDelDev = prs.filter((pr) => {
    return pr.idAutor === dev.id;
  });

  const prsAbiertos = prsDelDev.filter((pr) => {
    return pr.estado === "abierto";
  });

  return {
    nombre: dev.nombre,
    rol: dev.rol,
    nivel: dev.nivel,
    bugsAsignados: bugsAsignados.length,
    bugsResueltos: bugsResueltos.length,
    prsAbiertos: prsAbiertos.length,
    disponible: dev.disponible
  };
}

//5.1 obtener tecnologias unicas
export function obtenerTecnologiasUnicas(devs: Desarrollador[]): string[] {
  const todas: string[] = [];

  devs.forEach((dev) => {
    dev.stack.forEach((tech) => {
      if (!todas.includes(tech)) {
        todas.push(tech);
      }
    });
  });

  return todas;
}