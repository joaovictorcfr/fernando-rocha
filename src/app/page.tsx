import { Header } from "../components/Header";
import { HeroSection } from "../components/HeroSection";
import { LocationSection } from "../components/LocationSection";
import { AboutSection } from "../components/AboutSection";
import { SpaceSection } from "../components/SpaceSection";
import { ProfessionalSection } from "../components/ProfessionalSection";
import { AppFooter } from "../components/AppFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:gap-32 lg:pt-16">
        <HeroSection />
        <LocationSection />
        <AboutSection />
        <SpaceSection />
        <ProfessionalSection />
      </main>
      <AppFooter />
    </div>
  );
}
