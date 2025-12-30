import { SectionTitle } from "./SectionTitle";
import { InfoCard } from "./InfoCard";

const spaceItems = [
  {
    title: "Recepção",
    description:
      "Chegada acolhedora, com café, água e um espaço confortável para esperar seu horário com tranquilidade.",
  },
  {
    title: "Estações de corte",
    description:
      "Cadeiras espaçosas, iluminação adequada e espelhos amplos para acompanhar cada detalhe do seu corte.",
  },
  {
    title: "Higiene e conforto",
    description:
      "Materiais higienizados, toalhas limpas e produtos de qualidade, sempre priorizando sua segurança.",
  },
];

export function SpaceSection() {
  return (
    <section
      id="space"
      aria-labelledby="space-title"
      className="space-y-6"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <SectionTitle
            id="space-title"
            title="Um ambiente"
            highlight="moderno e aconchegante"
            description="Luzes, poltronas confortáveis, aroma agradável e uma playlist que deixa o clima leve. Cada detalhe foi pensado para você relaxar enquanto cuida do visual."
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {spaceItems.map((item) => (
          <InfoCard
            key={item.title}
            title={item.title}
            className="rounded-3xl"
          >
            {item.description}
          </InfoCard>
        ))}
      </div>
    </section>
  );
}


