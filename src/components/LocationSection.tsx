import { SectionTitle } from "./SectionTitle";

export const contactInfo = {
  address: "R. Hipólito Cassiano - Centro, Pau dos Ferros - RN",
  whatsapp: "(84) 99917-4880",
  instagram: "@fernandorochabarbearia_",
};

const accessHighlights = [
  {
    title: "Ponto de referência",
    description: "Por trás do antigo prédio da caixa econômica.",
  },
  {
    title: "Estacionamento",
    description: "Vagas em frente e na lateral da barbearia ",
  },
];

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] lg:items-start"
    >
      <div className="space-y-4">
        <SectionTitle
          id="location-title"
          title="Localização"
          highlight="de fácil acesso"
          description="Estamos em uma região central da cidade, com estacionamento e pontos de referência próximos."
        />
        <dl className="space-y-3 text-sm text-slate-200">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Endereço
            </dt>
            <dd className="mt-1">{contactInfo.address}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Contato
            </dt>
            <dd className="mt-1 space-y-0.5">
              <p>WhatsApp: {contactInfo.whatsapp}</p>
              <p>Instagram: {contactInfo.instagram}</p>
            </dd>
          </div>
        </dl>
        <a
          href="https://www.google.com/maps/search/?api=1&query=R.+Hipólito+Cassiano+Pau+dos+Ferros+RN"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-blue-900 px-6 py-2.5 text-sm font-semibold shadow-sm shadow-gray-200 transition hover:bg-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 text-white lg:hidden"
        >
          Abrir no Google Maps
        </a>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-4 shadow-lg shadow-black/40 sm:p-6">
        <div className="mb-2 flex items-center justify-between gap-4 text-xs text-slate-400">
          <span className="font-medium text-slate-200">
            Como chegar até a barbearia
          </span>
        </div>
        <div className="h-62 overflow-hidden rounded-2xl sm:h-72">
          <div className="flex h-full flex-col justify-between gap-4 lg:gap-0">
            <div className=" relative flex items-center justify-between">
              <iframe
                title="Mapa da Fernando Rocha Barbearia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.1300297119806!2d-38.20813922420431!3d-6.113191159952982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7bb3315c3e6c413%3A0x3cbcb3f2a40d00cd!2sR.%20Hip%C3%B3lito%20Cassiano%2C%20Pau%20dos%20Ferros%20-%20RN%2C%2059900-000!5e0!3m2!1spt-BR!2sbr!4v1767036414644!5m2!1spt-BR!2sbr"
                className="w-full rounded-2xl lg:h-50"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 bg-slate-950/60" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-[0.7rem] text-slate-100">
              {accessHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-slate-900/80 p-3"
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
