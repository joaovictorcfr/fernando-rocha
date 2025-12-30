export function AppFooter() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row items-center sm:px-6 lg:px-8 justify-center text-center">
        <p>
          © {new Date().getFullYear()} Fernando Rocha Barbearia. Todos os
          direitos reservados.
        </p>
      </div>
    </footer>
  );
}
