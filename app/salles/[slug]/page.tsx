export const instant = false;
//import { connection } from "next/server";
import { salles } from "@/lib/content/salles";
import Header from "@/components/Header";
import { notFound } from "next/navigation";

// const salles = [
//   {
//     slug: "sante",
//     number: "01",
//     title: "Santé",
//     description: "Les grandes avancées médicales et scientifiques.",
//     achievements: [
//       "Développement des vaccins à ARN messager.",
//       "Progrès dans la médecine personnalisée.",
//       "Avancées dans la chirurgie assistée par robot."
//     ],
//   },
//   {
//     slug: "technologie",
//     number: "02",
//     title: "Technologie",
//     description: "Les innovations qui ont transformé notre quotidien.",
//     achievements: [
//       "Développement de l'intelligence artificielle.",
//       "Progrès de l'informatique quantique.",
//       "Développement des technologies numériques."
//     ],
//   },
//   {
//     slug: "environnement",
//     number: "03",
//     title: "Environnement",
//     description: "Les réussites pour protéger notre planète.",
//     achievements: [
//       "Développement des énergies renouvelables.",
//       "Progrès dans le stockage de l'énergie.",
//       "Innovations pour la protection des océans."
//     ],
//   },
//   {
//     slug: "exploration-spatiale",
//     number: "04",
//     title: "Exploration spatiale",
//     description: "Les découvertes et les aventures au-delà de la Terre.",
//     achievements: [
//       "Exploration de nouvelles régions spatiales.",
//       "Développement des missions robotiques.",
//       "Progrès des technologies spatiales."
//     ],
//   },
// ];

export function generateStaticParams() {
    return salles.map((salle) => ({
      slug: salle.slug,
    }));
}
export default async function SallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
    //await connection();
  
    const { slug } = await params;

  const salle = salles.find((item) => item.slug === slug);

  if (!salle) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#070B18] text-white">
      <Header />

      <section className="px-8 py-20">
        <a href="/salles" className="text-cyan-400 hover:underline">
          ← Retour aux salles
        </a>

        <p className="mt-12 text-sm tracking-[0.4em] text-cyan-400">
          SALLE {salle.number}
        </p>

        <h1 className="mt-5 text-5xl font-bold">
          {salle.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          {salle.description}
        </p>

        <h2 className="mt-16 mb-8 text-2xl font-bold">
          Grandes réussites
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {salle.achievements.map((achievement, index) => (
            <article
              key={index}
              className="rounded-xl border border-cyan-400/20 bg-[#10182B] p-7"
            >
              <p className="mb-4 text-cyan-400">
                0{index + 1}
              </p>

              <p className="text-gray-200">
                {achievement}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
