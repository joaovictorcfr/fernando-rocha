"use client";
import { redirectToWhatsApp } from "@/utils/redirectToWhats";
import { contactInfo } from "./LocationSection";
import Image from "next/image";
import logo from "../../public/img/logo/logo-fr.svg";
const message =
  "Olá, gostaria de agendar um horário na Fernando Rocha Barbearia.";
export const Header = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/70 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 w-full justify-between lg:justify-normal lg:w-70"
        >
          <div className="relative size-24">
            <Image
              src={logo}
              alt="Fernando Rocha"
              className="object-cover"
              fill
              priority
              sizes="14px"
            />
          </div>

          <div className="flex flex-col leading-none">
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.16em] uppercase text-white">
                Fernando Rocha
              </span>
              <span className="text-xs text-slate-400">
                Barbearia & Grooming
              </span>
            </div>
            <button
              onClick={() => redirectToWhatsApp(contactInfo.whatsapp, message)}
              className="inline-flex items-center justify-center rounded-full bg-blue-900 px-6 py-2.5 text-sm font-semibold shadow-sm shadow-gray-200 transition hover:bg-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 text-white lg:hidden mt-2"
            >
              Agendar agora
            </button>
          </div>
        </a>

        <nav
          className="hidden items-center gap-6 text-sm font-medium text-slate-200 lg:flex"
          aria-label="Navegação principal"
        >
          <a
            href="#hero"
            className="transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-full px-2 py-1"
          >
            Início
          </a>
          <a
            href="#location"
            className="transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-full px-2 py-1"
          >
            Localização
          </a>
          <a
            href="#about"
            className="transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-full px-2 py-1"
          >
            Sobre
          </a>
          <a
            href="#space"
            className="transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-full px-2 py-1"
          >
            Ambiente
          </a>
          <a
            href="#professional"
            className="transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-full px-2 py-1"
          >
            Profissional
          </a>
          <button
            onClick={() => redirectToWhatsApp(contactInfo.whatsapp, message)}
            className="inline-flex items-center justify-center rounded-full bg-blue-900 px-6 py-2.5 text-sm font-semibold shadow-sm shadow-gray-200 transition hover:bg-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 text-white"
          >
            Agendar agora
          </button>
        </nav>
      </div>
    </header>
  );
};
