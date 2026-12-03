import Header from "@/components/Header";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#070B18] text-white">

      {/* Navigation Bar */}
      <Header />

      {/* Hero Section */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

        <p className="mb-6 text-sm uppercase tracking-[0.4em] text-cyan-400">
          Musée des réussites de l'Humanité
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          L'histoire de l'humanité.
          <br />
          <span className="text-cyan-400">
            Le futur de notre monde.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
          Découvrez les grandes réussites de l'humanité,
          explorez les innovations qui ont transformé notre monde
          et imaginez les possibilités de demain.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <a
            href="/salles"
            className="rounded-full bg-cyan-400 px-8 py-3 font-semibold text-[#070B18] transition hover:bg-cyan-300"
          >
            Découvrir le musée
          </a>

          <a
            href="/frise"
            className="rounded-full border border-white/20 px-8 py-3 text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Explorer la chronologie
          </a>

        </div>

        <div className="mt-20 text-xs tracking-[0.3em] text-gray-500">
          2006 — 2046
        </div>

      </section>

    </main>
  );
}
