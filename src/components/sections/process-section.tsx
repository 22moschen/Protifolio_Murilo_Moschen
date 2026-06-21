import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionTitle } from "@/components/shared/section-title"
import { CloudUpload, Code2, Compass, Files } from "lucide-react"

const steps = [
  {
    title: "Descoberta",
    description: "Entendimento do problema, objetivos, contexto e restrições reais do produto.",
    icon: Compass,
  },
  {
    title: "Planejamento",
    description: "Arquitetura, escopo, backlog e decisões técnicas para manter velocidade e qualidade.",
    icon: Files,
  },
  {
    title: "Desenvolvimento",
    description: "Implementação com foco em performance, DX, testes e UI/UX orientados a conversão.",
    icon: Code2,
  },
  {
    title: "Deploy",
    description: "Publicação, observabilidade e otimizações contínuas para manter o produto estável e rápido.",
    icon: CloudUpload,
  },
] as const

export function ProcessSection() {
  return (
    <section aria-label="Processo de Trabalho" className="py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="PROCESSO"
          title="Um fluxo de trabalho simples, previsível e orientado a entrega."
          description="Sem ruído: etapas claras para reduzir risco, aumentar qualidade e acelerar lançamentos."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <Reveal key={step.title} delay={idx * 0.04}>
                <div className="glass relative overflow-hidden rounded-[var(--radius-card)] p-6">
                  <div className="absolute inset-0 opacity-0 transition duration-500 hover:opacity-100">
                    <div className="absolute inset-0 bg-[radial-gradient(700px_380px_at_20%_10%,rgba(110,231,255,0.14),transparent_60%),radial-gradient(700px_380px_at_80%_70%,rgba(124,58,237,0.16),transparent_55%)]" />
                  </div>
                  <div className="relative flex items-start gap-4">
                    <div className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/85">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-[0.16em] text-white/55">
                        ETAPA {idx + 1}
                      </p>
                      <p className="mt-1 text-base font-semibold tracking-tight text-white">
                        {step.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

