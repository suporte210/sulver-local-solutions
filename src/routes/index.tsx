import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MousePointer2, ShieldCheck, Smartphone, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SolutionsGallery } from "@/components/site/SolutionsGallery";
import { ConversionSections } from "@/components/site/ConversionSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sulver Design — Seu negócio com um app próprio" },
      {
        name: "description",
        content:
          "Cardápio digital, agendamento e ordens de serviço com a sua marca. Sem comissão por pedido. Conheça os modelos e solicite seu orçamento.",
      },
      { property: "og:title", content: "Sulver Design — Seu negócio com um app próprio" },
      {
        property: "og:description",
        content: "Apps para negócios locais: sua marca, seus clientes e zero comissão por pedido.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const stats = [
  { icon: Smartphone, value: "100%", label: "feito para celular" },
  { icon: MousePointer2, value: "0", label: "downloads necessários" },
  { icon: Clock3, value: "24h", label: "pedidos e agendamentos" },
];

function Home() {
  return (
    <>
      <section className="relative px-5 pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <span className="hero-badge inline-flex items-center gap-2 rounded-full border border-primary-glow/30 bg-primary/5 px-3 py-2 text-[11px] font-medium text-muted-foreground sm:px-4 sm:text-xs">
              <span className="size-1.5 shrink-0 rounded-full bg-accent" />
              Agência de apps para negócios locais
            </span>
            <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.15] sm:text-5xl lg:text-6xl">
              Seu negócio local,
              <br className="hidden sm:block" />{" "}
              <span className="text-accent text-neon">na palma da mão</span>
              <br className="hidden sm:block" /> do cliente.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
              Apps com a sua marca para transformar pedidos, agendamentos e serviços em mais
              oportunidades de venda.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 min-[400px]:flex-row">
              <Button
                asChild
                variant="hero"
                size="xl"
                className="h-12 rounded-lg px-5 text-sm sm:h-14 sm:px-7 sm:text-base"
              >
                <Link to="/orcamento">
                  Solicitar Orçamento <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="glass"
                size="xl"
                className="h-12 rounded-lg px-5 text-sm sm:h-14 sm:px-7 sm:text-base"
              >
                <Link to="/solucoes">Ver soluções</Link>
              </Button>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5 text-accent" />
              Orçamento sem compromisso. Seu app, sua marca.
            </p>
          </Reveal>
          <Reveal
            delay={100}
            className="mx-auto mt-9 grid max-w-3xl grid-cols-3 gap-2 sm:mt-12 sm:gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border bg-card px-2 py-4 sm:px-5 sm:py-5"
              >
                <stat.icon className="mx-auto mb-2 size-4 text-primary-glow" />
                <p className="font-display text-2xl font-bold sm:text-3xl">{stat.value}</p>
                <p className="mx-auto mt-1 max-w-32 text-[10px] leading-relaxed text-muted-foreground sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>
          <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-x-2 gap-y-1 border-y border-accent/15 py-3 text-[11px] text-muted-foreground sm:text-sm">
            <Check className="size-3.5 text-accent" />
            <span className="font-semibold text-accent">Sem comissões por pedido</span>
            <span aria-hidden>•</span>
            <span>Seu cliente compra direto de você</span>
          </div>
        </div>
      </section>
      <section className="px-5 pb-20 pt-8 sm:pb-24 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-label">SOLUÇÕES PARA QUEM EMPREENDE</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Apps feitos para o seu
              <br className="hidden sm:block" /> tipo de negócio
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Escolha seu segmento. Experimente o modelo. Imagine com a sua marca.
            </p>
          </Reveal>
          <SolutionsGallery />
        </div>
      </section>
      <ConversionSections />
    </>
  );
}
