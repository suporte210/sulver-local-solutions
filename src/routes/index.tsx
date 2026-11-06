import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Rocket, Smartphone, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroLogo } from "@/components/site/Brand";
import { Reveal } from "@/components/site/Reveal";
import { SolutionCard } from "@/components/site/SolutionCard";
import { solutions } from "@/components/site/solutions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sulver Design — Apps e web apps para negócios locais" },
      {
        name: "description",
        content:
          "Cardápio digital, agendamento para salões e ordens de serviço para oficinas. Digitalize seu negócio local com a Sulver Design.",
      },
      { property: "og:title", content: "Sulver Design — Digitalize seu negócio local" },
      {
        property: "og:description",
        content: "Aplicativos sob medida para delivery, salões, oficinas e borracharias.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { value: "+120", label: "negócios digitalizados" },
  { value: "7 dias", label: "para o app no ar" },
  { value: "24h", label: "pedidos e agendamentos" },
];

const steps = [
  { icon: Smartphone, title: "Conte sua ideia", text: "Você diz como funciona o seu negócio. A gente escuta." },
  { icon: Zap, title: "Criamos o app", text: "Design moderno, rápido e com a cara da sua marca." },
  { icon: Rocket, title: "No ar em dias", text: "Seu cliente acessa pelo celular, sem baixar nada." },
  { icon: TrendingUp, title: "Venda mais", text: "Menos papel, mais pedidos e clientes voltando." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative px-4 pb-20 pt-32 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="text-center lg:text-left">
            <Reveal>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Agência de apps para negócios locais
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-6xl">
                Seu negócio local, <span className="text-gradient">na palma da mão</span> do cliente.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
                Criamos aplicativos e web apps para delivery, salões, oficinas e borracharias venderem
                mais — com pedidos, agendamentos e ordens de serviço direto pelo celular.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button asChild variant="hero" size="xl">
                <Link to="/orcamento">
                  Solicitar Orçamento <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/solucoes">Ver soluções</Link>
              </Button>
            </Reveal>
          </div>

          <Reveal delay={200} className="order-first lg:order-none">
            <HeroLogo />
          </Reveal>
        </div>

        <Reveal delay={400} className="mx-auto mt-20 grid max-w-4xl grid-cols-3 gap-3 sm:gap-6">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-3 py-5 text-center sm:px-6">
              <p className="font-display text-2xl font-bold text-gradient sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* SOLUÇÕES */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Soluções
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Apps feitos para o seu tipo de negócio</h2>
            <p className="mt-4 text-muted-foreground">
              Escolha um modelo pronto e personalize com a sua marca — ou peça algo sob medida.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={i * 120}>
                <SolutionCard solution={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold sm:text-5xl">
              Do papel para o <span className="text-gradient">digital</span> em 4 passos
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="glass h-full rounded-3xl p-6 transition-colors hover:border-primary-glow/40">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-4xl font-extrabold text-foreground/10">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <Reveal className="mx-auto max-w-5xl">
          <div className="glass-strong relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
            <h2 className="relative text-3xl font-bold sm:text-5xl">Pronto para digitalizar seu negócio?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">
              Peça um orçamento sem compromisso e receba uma proposta feita para a sua realidade.
            </p>
            <Button asChild variant="hero" size="xl" className="relative mt-8">
              <Link to="/orcamento">
                Solicitar Orçamento <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
