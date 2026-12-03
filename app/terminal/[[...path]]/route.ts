import { events } from "@/lib/content/frise";
import { salles } from "@/lib/content/salles";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  const { path } = await params;
  const currentPath = path?.join("/") || "";

  let content = "";
  let status = 200;

  // 1. Page d'accueil
  if (currentPath === "") {
    content = `
========================================
         MUSEE DE L'HUMANITE
========================================

Bienvenue dans notre musee !

Decouvrez les grandes realisations
de l'humanite a travers nos salles.

Commandes disponibles :
- /salles
- /frise

========================================
`;

  // 2. Liste des salles
  } else if (currentPath === "salles") {
    content = `
========================================
               NOS SALLES
========================================

${salles
  .map(
    (salle) => `
${salle.number} - ${salle.title}
${salle.description}
`
  )
  .join("\n")}

========================================
`;

  // 3. Details d'une salle
  } else if (currentPath.startsWith("salles/")) {
    const slug = path?.[1];

    const salle = salles.find((item) => item.slug === slug);

    if (salle) {
      content = `
========================================
             SALLE ${salle.number}
========================================

${salle.title}

${salle.description}

GRANDES REUSSITES :

${salle.achievements
  .map((item, index) => `${index + 1}. ${item}`)
  .join("\n")}

========================================
`;
    } else {
      content = "Salle introuvable.\n";
      status = 404;
    }

  // 4. Frise chronologique
} else if (currentPath === "frise") {
  content = `
========================================
       FRISE CHRONOLOGIQUE
========================================

${events
  .map(
    (event) => `
${event.year} - ${event.title}
${event.future ? "[ FUTUR IMAGINE ]" : "[ PASSE / PRESENT ]"}

${event.description}
`
  )
  .join("\n----------------------------------------\n")}

========================================
`;
  // 5. Page introuvable
  } else {
    content = `
========================================
             PAGE 404
========================================

Page introuvable.

========================================
`;
    status = 404;
  }

  return new Response(content.trim() + "\n", {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Vary": "User-Agent, Accept",
    },
  });
}
