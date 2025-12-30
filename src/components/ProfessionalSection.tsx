import Image from "next/image";
import { SectionTitle } from "./SectionTitle";
import fernandoRocha from "../../public/img/photos-project/fernando-rocha-work.jpeg";

const professionalStats = [
  {
    label: "Experiência",
    value: "+6 anos em barbearias",
  },
  {
    label: "Especialidades",
    value: "Degradê, barba e visagismo",
  },
];

export function ProfessionalSection() {
  return (
    <section
      id="professional"
      aria-labelledby="professional-title"
      className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center"
    >
      <div className="space-y-4">
        <SectionTitle
          id="professional-title"
          title="O profissional por"
          highlight="trás da cadeira"
        />
        <p className="text-sm text-slate-300 sm:text-base">
          Fernando Rocha é barbeiro há mais de 6 anos e fundou a barbearia para
          oferecer uma experiência de atendimento diferente. Apaixonado pela
          profissão, busca constantemente cursos e atualizações para levar o
          melhor em estilo masculino.
        </p>
        <p className="text-sm text-slate-300 sm:text-base">
          Além da técnica, Fernando acredita que um bom corte começa com uma boa
          conversa. Por isso, cada atendimento é único, entendendo o que você
          gosta, sua rotina e o visual que faz sentido para o seu dia a dia.
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-4 text-xs text-slate-200 sm:text-sm md:max-w-md">
          {professionalStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
            >
              <dt className="text-slate-400">{stat.label}</dt>
              <dd className="mt-1 font-semibold text-slate-50">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <aside
        aria-label="Destaque do profissional"
        className="rounded-3xl border border-white/40 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 p-px shadow-lg shadow-blue-900/50"
      >
        <div className="relative w-full h-100">
          <Image
            alt="Fernando Rocha trabalhando"
            src={fernandoRocha}
            fill
            className="object-cover rounded-t-3xl"
            sizes="100%"
          />
        </div>
        <div className="rounded-[1.35rem] bg-slate-950/90 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
            Depoimento do barbeiro
          </p>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            &quot;Meu objetivo é que cada cliente se sinta em casa. Aqui não é
            só sobre cortar o cabelo ou fazer a barba, é sobre ter um momento só
            seu, para cuidar da imagem e desligar da correria lá fora.&quot;
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-100">
            Fernando Rocha
          </p>
          <p className="text-xs text-slate-400">Barbeiro & fundador</p>
        </div>
      </aside>
    </section>
  );
}
