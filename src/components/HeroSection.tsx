const heroStats = [
  {
    label: "Horário",
    value: "Seg a Sáb · 8:30h às 18h",
  },
  {
    label: "Atendimento",
    value: "Com hora marcada ou walk-in",
  },
  {
    label: "Especialidades",
    value: "Corte masculino · Barba · Navalha",
  },
];

const heroHighlights = [
  {
    title: "Cortes clássicos",
    description: "Do social ao degradê, do jeito que combina com você.",
  },
  {
    title: "Barba e navalha",
    description: "Acabamento preciso com toalha quente e hidratação.",
  },
  {
    title: "Ambiente exclusivo",
    description: "Música, café e conforto em cada detalhe.",
  },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center"
    >
      <div className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-white bg-slate-900/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white">
          Experiência Fernando Rocha
          <span className="h-1 w-1 rounded-full bg-white" />
          Desde 2018
        </p>
        <h1
          id="hero-title"
          className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl"
        >
          Mais que um corte,{" "}
          <span className="bg-linear-to-r from-blue-100 to-blue-950 bg-clip-text text-transparent">
            um ritual de cuidado
          </span>{" "}
          pensado para você.
        </h1>
        <p className="max-w-xl text-pretty text-sm text-slate-300 sm:text-base">
          Um espaço moderno, confortável e exclusivo para quem valoriza
          detalhes. Corte masculino, barba, acabamento e tratamentos especiais
          em um ambiente acolhedor e cheio de personalidade.
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-xs text-slate-300 sm:text-sm md:grid-cols-3">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
            >
              <dt className="text-slate-400">{stat.label}</dt>
              <dd className="mt-1 font-semibold text-slate-50">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 shadow-xl shadow-black/40 sm:h-80 md:h-full"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(20,40,120,0.25),transparent_55%),radial-gradient(circle_at_85%_10%,rgba(60,120,200,0.12),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(5,15,40,0.95),#050b1f)]" />

        <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                Fernando Rocha
              </p>
              <p className="mt-1 text-sm text-slate-200">
                Seu novo ponto de cuidado em barbearia.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-900 bg-slate-950/60 px-4 py-2 text-right text-xs text-slate-100">
              <p className="font-semibold text-white">4,9/5</p>
              <p className="text-[0.65rem] text-slate-400">
                Avaliação dos clientes
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-[0.7rem] text-slate-200 sm:gap-4">
            {heroHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-900/80 p-3 sm:p-4 border"
              >
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
