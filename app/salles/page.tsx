
import Header from "@/components/Header";

const salles = [
  {
    slug: "sante",
    number: "01",
    title: "Santé",
    description: "Les grandes avancées médicales et scientifiques.",
  },
  {
    slug: "technologie",
    number: "02",
    title: "Technologie",
    description: "Les innovations qui ont transformé notre quotidien.",
  },
  {
    slug: "environnement",
    number: "03",
    title: "Environnement",
    description: "Les réussites pour protéger notre planète.",
  },
  {
    slug: "exploration-spatiale",
    number: "04",
    title: "Exploration spatiale",
    description: "Les découvertes et les aventures au-delà de la Terre.",
  },
];

export default function SallesPage() {
  return (
    <main className="min-h-screen bg-[#070B18] text-white">
      <Header />

      <section className="px-8 py-20">
        <p className="mb-4 text-sm tracking-[0.4em] text-cyan-400">
          EXPLOREZ LE MUSÉE
        </p>

        <h1 className="mb-6 text-5xl font-bold">
          Les salles du musée
        </h1>

        <p className="mb-14 max-w-2xl text-gray-400">
          Découvrez les grandes réussites de l'humanité
          à travers différentes disciplines.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {salles.map((salle) => (
            
          <a
            key={salle.number}
            href={`/salles/${salle.slug}`}
            className="block rounded-2xl border border-cyan-400/20 bg-[#10182B] p-8 transition hover:border-cyan-400 hover:bg-[#162238] cursor-pointer"
          >
            <p className="mb-5 text-cyan-400">{salle.number}</p>

            <h2 className="mb-3 text-2xl font-bold">
              {salle.title}
            </h2>

            <p className="text-gray-400">
              {salle.description}
            </p>
          </a>

          ))}
        </div>
      </section>
    </main>
  );
}
