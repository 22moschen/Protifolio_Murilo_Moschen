import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionTitle } from "@/components/shared/section-title"
import { TechnologyCard } from "@/components/ui/technology-card"

const tech = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "TailwindCSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "PostgreSQL"],
  },
  {
    title: "Mobile",
    items: ["Flutter"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "Docker", "Vercel", "Figma"],
  },
] as const

export function TechnologiesSection() {
  return (
    <section aria-label="Tecnologias" className="py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="STACK"
          title="Tecnologias escolhidas para construir e escalar produtos."
          description="Um conjunto pragmático: moderno, performático e preparado para evolução."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {tech.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 0.04}>
              <TechnologyCard title={card.title} items={card.items} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

