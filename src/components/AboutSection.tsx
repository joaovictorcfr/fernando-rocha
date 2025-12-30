import { SectionTitle } from "./SectionTitle";
import { InfoCard } from "./InfoCard";
import workImage from "../../public/img/photos-project/fernando-rocha.jpeg";
import Image from "next/image";

const aboutCards = [
  {
    title: "Missão",
    description:
      "Entregar uma experiência completa de cuidado masculino, com qualidade, conforto e respeito ao tempo de cada cliente.",
  },
  {
    title: "Visão",
    description:
      "Ser referência em barbearia moderna na região, unindo atendimento humano, técnica e ambiente acolhedor.",
  },
  {
    title: "Valores",
    description:
      "Respeito, pontualidade, profissionalismo e paixão pelo que fazemos em cada atendimento.",
  },
  {
    title: "Propósito",
    description:
      "Elevar a autoestima de cada cliente, proporcionando momentos de cuidado, confiança e bem-estar em cada visita.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex flex-col lg:justify-between lg:flex-row gap-4 lg:items-center"
    >
      <div className="flex flex-col gap-2">
        <div className="max-w-3xl space-y-3 lg:w-140">
          <SectionTitle
            id="about-title"
            title="Uma barbearia pensada"
            highlight="em cada detalhe"
          />
          <p className="text-sm text-slate-300 sm:text-base">
            A Fernando Rocha Barbearia nasceu para valorizar o atendimento tanto
            quanto o corte, oferecendo atenção, tempo e cuidado a cada cliente.
          </p>
          <p className="text-sm text-slate-300 sm:text-base">
            Unimos técnicas clássicas e tendências modernas, respeitando o
            estilo e a rotina de cada cliente. Do atendimento ao acabamento
            final, tudo é pensado para você sair confiante.
          </p>
        </div>
        <div className="grid gap-4 text-sm text-slate-200 md:grid-cols-2 lg:w-140">
          {aboutCards.map((card) => (
            <InfoCard key={card.title} title={card.title}>
              {card.description}
            </InfoCard>
          ))}
        </div>
      </div>

      <div className="relative w-full h-100 lg:size-125 shadow-lg shadow-blue-900/50 rounded-2xl">
        <Image
          alt="Fernando Rocha trabalhando"
          src={workImage}
          fill
          priority
          sizes="100%"
          className="object-cover rounded-2xl"
        />
      </div>
    </section>
  );
}
