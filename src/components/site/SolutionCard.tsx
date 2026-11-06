import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import type { Solution } from "./solutions";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <article className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary-glow/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={solution.image}
          alt={`Exemplo de app: ${solution.title}`}
          width={1024}
          height={768}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
        <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium">
          {solution.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl font-bold">{solution.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{solution.description}</p>
        <ul className="space-y-2">
          {solution.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Check className="h-3 w-3" />
              </span>
              {f}
            </li>
          ))}
        </ul>
        <Link
          to="/orcamento"
          className="mt-auto inline-flex items-center gap-1.5 pt-2 font-display text-sm font-semibold text-primary-glow transition-colors hover:text-accent"
        >
          Quero esse app <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
