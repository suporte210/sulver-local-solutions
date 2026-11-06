import { Link } from "@tanstack/react-router";
import { BrandMark } from "./Brand";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-4 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <BrandMark />
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Aplicativos e web apps que colocam o seu negócio local no bolso do cliente.
          </p>
        </div>
        <nav className="flex gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <Link to="/solucoes" className="hover:text-foreground">Soluções</Link>
          <Link to="/orcamento" className="hover:text-foreground">Orçamento</Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Sulver Design
        </p>
      </div>
    </footer>
  );
}
