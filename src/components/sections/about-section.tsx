import Image from "next/image"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionTitle } from "@/components/shared/section-title"
import { Gauge, Layers, Layout, Search, Smartphone, Sparkles } from "lucide-react"

const highlights = [
  { title: "Desenvolvimento Full Stack", icon: Layers },
  { title: "Sistemas Web", icon: Layout },
  { title: "Desenvolvimento Mobile", icon: Smartphone },
  { title: "UX/UI", icon: Sparkles },
  { title: "Performance", icon: Gauge },
  { title: "SEO", icon: Search },
] as const

export function AboutSection() {
  return (
    <section id="sobre" aria-label="Sobre" className="py-20 sm:py-28">
      <Container className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionTitle
            eyebrow="SOBRE"
            title="Construo produtos com mentalidade de entrega, não só de código."
            description="Meu foco é transformar requisitos em sistemas escaláveis, com experiência refinada, arquitetura sustentável e atenção obsessiva à performance e SEO."
          />

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {highlights.map((h, idx) => {
              const Icon = h.icon
              return (
                <Reveal
                  key={h.title}
                  delay={idx * 0.03}
                  className="glass flex items-center gap-3 rounded-2xl px-4 py-3"
                >
                  <div className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/85">
                    <Icon className="size-5" />
                  </div>
                  <p className="text-sm font-medium text-white/90">{h.title}</p>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mt-10">
            <div className="glass rounded-[var(--radius-card)] p-6">
              <p className="text-sm leading-relaxed text-white/70">
                Trabalho como <span className="text-white/90">desenvolvedor Full Stack</span> com
                foco em produtos web modernos, integrações e sistemas que precisam ser fáceis de
                manter e evoluir. Meu objetivo é entregar soluções que performam bem, são fáceis de
                usar e passam confiança para usuários e negócios.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:justify-self-end">
          <div className="glass relative overflow-hidden rounded-[32px] p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] bg-white/4">
              <Image
                src="/projects/imgperfilpngtranspatenteia.png"
                alt="Murilo Oliveira"
                fill
                sizes="(max-width: 768px) 88vw, 420px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

