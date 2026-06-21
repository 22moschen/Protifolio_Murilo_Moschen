import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { Globe, Laptop, Rocket, Trophy } from "lucide-react"

const items = [
  {
    title: "Líder de Desenvolvimento",
    subtitle: "Revista Trivento",
    icon: Trophy,
  },
  {
    title: "Projeto Internacional",
    subtitle: "Moschen Stone",
    icon: Globe,
  },
  {
    title: "Full Stack",
    subtitle: "Web + Mobile",
    icon: Laptop,
  },
  {
    title: "Aplicações Reais",
    subtitle: "Projetos publicados",
    icon: Rocket,
  },
] as const

export function CredibilitySection() {
  return (
    <section aria-label="Credibilidade" className="border-y border-white/8 bg-black/15">
      <Container className="py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal
                key={item.title}
                delay={idx * 0.04}
                className="glass flex items-center gap-4 rounded-[var(--radius-card)] px-5 py-4"
              >
                <div className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/85">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-white/65">{item.subtitle}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

