import { events } from "@/lib/content/frise";
import Header from "@/components/Header";

// const events = [
//   {
//     year: "2006",
//     title: "Une nouvelle ère numérique",
//     description: "Le monde entre dans une période de transformation technologique.",
//     future: false,
//   },
//   {
//     year: "2010",
//     title: "L'essor des smartphones",
//     description: "Les smartphones transforment la communication et le quotidien.",
//     future: false,
//   },
//   {
//     year: "2020",
//     title: "Une révolution scientifique",
//     description: "Les vaccins à ARN messager marquent une avancée majeure.",
//     future: false,
//   },
//   {
//     year: "2026",
//     title: "Aujourd'hui",
//     description: "Un monde connecté qui continue d'innover et de se transformer.",
//     future: false,
//   },
//   {
//     year: "2030",
//     title: "Une médecine augmentée",
//     description: "Imaginez des traitements toujours plus personnalisés et accessibles.",
//     future: true,
//   },
//   {
//     year: "2040",
//     title: "Un avenir durable",
//     description: "Imaginez des villes plus intelligentes et une énergie plus propre.",
//     future: true,
//   },
//   {
//     year: "2046",
//     title: "Le futur de l'humanité",
//     description: "Quelles seront les prochaines grandes réussites de notre civilisation ?",
//     future: true,
//   },
// ];

export default function FrisePage() {
  return (
    <main className="min-h-screen bg-[#070B18] text-white">
      <Header />

      <section className="px-8 py-20">
        <p className="mb-4 text-sm tracking-[0.4em] text-cyan-400">
          2006 — 2046
        </p>

        <h1 className="mb-6 text-5xl font-bold">
          La chronologie de l'humanité
        </h1>

        <p className="mb-16 max-w-2xl text-lg text-gray-400">
          Retour sur les grandes réussites de notre passé
          et projection vers les possibilités de demain.
        </p>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-cyan-400/30" />

          <div className="space-y-12">
            {events.map((event) => (
              <article
                key={event.year}
                className="relative pl-12"
              >
                <div className="absolute left-[9px] top-2 h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-[#070B18]" />

                <div className="rounded-2xl border border-cyan-400/20 bg-[#10182B] p-7 transition hover:border-cyan-400/60">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="text-2xl font-bold text-cyan-400">
                      {event.year}
                    </span>

                    <span className={`rounded-full px-3 py-1 text-xs ${
                      event.future
                        ? "bg-purple-500/20 text-purple-300"
                        : "bg-cyan-400/10 text-cyan-300"
                    }`}>
                      {event.future ? "FUTUR IMAGINÉ" : "PASSÉ / PRÉSENT"}
                    </span>
                  </div>

                  <h2 className="mb-3 text-xl font-bold">
                    {event.title}
                  </h2>

                  <p className="text-gray-400">
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
