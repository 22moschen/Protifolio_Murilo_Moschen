import Image from "next/image"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section aria-label="Hero" className="relative min-h-[calc(100dvh-4rem)]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <div className="grid-dots absolute left-1/2 top-24 h-[520px] w-[820px] -translate-x-1/2 rounded-[48px] opacity-45" />
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />
      </div>

      <Container className="relative grid min-h-[calc(100dvh-4rem)] items-center gap-12 py-16 md:grid-cols-2 md:py-20">
        <div className="max-w-xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs font-medium tracking-[0.16em] text-white/70">
              Full Stack · Web + Mobile · Produtos reais
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-6">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Transformo ideias em produtos digitais escaláveis.
            </h1>
          </Reveal>

          <Reveal delay={0.12} className="mt-5">
            <p className="text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
              Desenvolvedor Full Stack especializado em aplicações web modernas, sistemas
              escaláveis e experiências digitais de alta performance.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-8 flex flex-wrap gap-3">
            <Button href="#projetos">Ver Projetos</Button>
            <Button href="#contato" variant="secondary">
              Entrar em Contato
            </Button>
          </Reveal>

          <Reveal delay={0.24} className="mt-10">
            <div className="flex flex-wrap gap-2 text-xs text-white/55">
              <span className="rounded-full border border-white/10 bg-white/3 px-3 py-1">
                Arquitetura & escalabilidade
              </span>
              <span className="rounded-full border border-white/10 bg-white/3 px-3 py-1">
                UX/UI orientado a produto
              </span>
              <span className="rounded-full border border-white/10 bg-white/3 px-3 py-1">
                SEO & performance
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[460px]">
          <div className="glass relative aspect-[4/5] w-full overflow-hidden rounded-[32px] p-3">
            <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-white/4">
              <Image
                src="/projects/imgperfilpngtranspatenteia.png"
                alt="Murilo Oliveira"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 460px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            </div>
            <div className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full bg-[#6ee7ff]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-20 size-64 rounded-full bg-[#7c3aed]/18 blur-3xl" />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

