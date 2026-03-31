
import { bugs, equipo, proyecto, pullRequests } from "./data/data";
import { buscarPorTecnologia, construirResumenDev, esSeniorOLead, filtrarDisponibles, obtenerNombrePorId, obtenerTecnologiasUnicas, presentarDev } from "./services/dev_service";
import { contarBugsPorEstado, esBugImportante, filtrarBugsPorEstado, formatearTituloBug, generarAlertasBugs, obtenerBugsPorDev } from "./services/bug_service";
import { clasificarPR, esPRAprobadoConRevisores, generarAlertasPRs, obtenerPRsSinRevisores } from "./services/pr_service";

//1.2 presentar dev
console.log("====================");            
console.log("1.2 presentarDev");
console.log(presentarDev(equipo[0]!));

//1.3 retorna true si el bug es importante
console.log("====================");
console.log("1.3 esBugImportante");
console.log(esBugImportante(bugs[3]!));

//1.4 clasificar PR
console.log("====================");
console.log("1.4 clasificarPR");
console.log(clasificarPR(pullRequests[0]!));

//2.1 filtrar desarrolladores disponibles
console.log("====================");
console.log("2.1 filtrarDisponibles");
const disponibles = filtrarDisponibles(equipo);
console.log(disponibles);

//2.2 filtrar bugs por estado
console.log("====================");
console.log("2.2 filtrarBugsPorEstado");
const abiertos = filtrarBugsPorEstado(bugs, "abierto");     

console.log(abiertos);

//2.3 obtener bugs por desarrollador    
console.log("====================");
console.log("2.3 obtenerBugsPorDev");
const bugsDev1 = obtenerBugsPorDev(bugs, 1);        

console.log(bugsDev1);

//2.4 obtener PRs sin revisores
console.log("====================");
console.log("2.4 obtenerPRsSinRevisores");
const sinRevisores = obtenerPRsSinRevisores(pullRequests);
console.log(sinRevisores);

//2.5 buscar desarrolladores por tecnologia
console.log("====================");
console.log("2.5 buscarPorTecnologia");
const devsReact = buscarPorTecnologia(equipo, "React");

console.log(devsReact);

//3.1 senior o lead
console.log("====================");
console.log("3.1 esSeniorOLead");
console.log(esSeniorOLead(equipo[0]!));

//3.2 formatear titulo bug
console.log("====================");
console.log("3.2 formatearTituloBug");
console.log(formatearTituloBug(bugs[0]!));

//3.3 PR aprobado con revisores
console.log("====================");
console.log("3.3 esPRAprobadoConRevisores");
console.log(esPRAprobadoConRevisores(pullRequests[1]!));

//3.4 obtener nombre por id
console.log("====================");
console.log("3.4 obtenerNombrePorId");
console.log(obtenerNombrePorId(equipo, 1));
console.log(obtenerNombrePorId(equipo, 99));

//4.1 construir resumen dev 
console.log("====================");
console.log("4.1 construirResumenDev");
const resumen = construirResumenDev(
  equipo[0]!,
  bugs,
  pullRequests
);

console.log(resumen);

//4.2 contar bugs por estado
console.log("====================");
console.log("4.2 contarBugsPorEstado");
const conteo = contarBugsPorEstado(bugs);

console.log(conteo);

//5.1 obtener tecnologias unicas
console.log("====================");
console.log("5.1 obtenerTecnologiasUnicas");
const tecnologias = obtenerTecnologiasUnicas(equipo);

console.log(tecnologias);

//7.1 reporte del proyecto
console.log("====================");
console.log("7.1 reporte del proyecto");

console.log("===== REPORTE DEL PROYECTO =====");

// Información general
console.log("Nombre:", proyecto.nombre);
console.log("Repositorio:", proyecto.repositorio);
console.log("Stack:", proyecto.stack.join(", "));

console.log("\n--- BUGS ---");

// Lista de bugs
proyecto.bugs.forEach((bug) => {
  console.log(
    `#${bug.id} - ${formatearTituloBug(bug)} | ${bug.estado}`
  );
});

console.log("\n--- PULL REQUESTS ---");

// Lista de PRs
proyecto.pullRequests.forEach((pr) => {
  console.log(
    `#${pr.id} - ${pr.titulo} | ${pr.estado} | ${clasificarPR(pr)}`
  );
});


//6.1 generar alertas bugs
console.log("====================");
console.log("6.1 generarAlertasBugs");
const alertas = generarAlertasBugs(bugs, equipo);

console.log(alertas);

//6.2 generar alertas PRs
console.log("====================");
console.log("6.2 generarAlertasPRs");
const alertasPR = generarAlertasPRs(pullRequests, equipo);

console.log(alertasPR);