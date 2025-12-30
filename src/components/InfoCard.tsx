import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function InfoCard({ title, children, className }: InfoCardProps) {
  return (
    <div
      className={`
    group relative overflow-hidden rounded-2xl border border-slate-800 
    bg-slate-950/80 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-blue-700/40
    hover:shadow-lg hover:shadow-blue-700/10 ${className ?? ""}
  `}
    >
      <div
        className="
      pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-linear-to-br from-blue-700/10 via-transparent to-transparent"
      />

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
        {title}
      </p>

      <div className="mt-2 text-sm text-slate-300">{children}</div>
    </div>
  );
}
