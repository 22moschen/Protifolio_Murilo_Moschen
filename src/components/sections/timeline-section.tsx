import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionTitle } from "@/components/shared/section-title"
import { TimelineItem } from "@/components/ui/timeline-item"

const timeline = [
  {
    year: "2023",
    title: "Início dos projetos web",
    description: "Primeiras entregas completas com foco em aplicações reais e boas práticas.",
  },
  {
    year: "2024",
    title: "Organize — 1º lugar (Experiência Aplicada)",
    description:
      "Premiação acadêmica com projeto de gestão empresarial, reforçando visão de produto e trabalho em equipe.",
  },
  {
    year: "2024",
    title: "Desenvolvimento Mobile (Flutter)",
    description: "Projetos multiplataforma e base sólida em UX e navegação mobile.",
  },
  {
    year: "2025",
    title: "Revista Trivento",
    description: "Liderança técnica e entrega de plataforma editorial em produção.",
  },
  {
    year: "2025",
    title: "AI Builders Hackathon — 1º lugar (Construtor Pro)",
    description:
      "Entrega de MVP em tempo recorde com PWA, Firebase e UX orientado a impacto no canteiro de obras.",
  },
  {
    year: "2025",
    title: "Clinix — 1º lugar (Experiência Aplicada)",
    description:
      "Aplicativo mobile para fisioterapeutas com foco em usabilidade clínica, cloud e arquitetura limpa.",
  },
  {
    year: "2026",
    title: "Moschen Stone Internacional",
    description: "Projeto global com foco em SEO internacional, performance e design premium.",
  },
  {
    year: "2026",
    title: "Hackathon TRAE.AI — 1º lugar (BloodLink)",
    description:
      "MVP funcional em poucas horas conectando hemocentros e doadores — tecnologia aplicada a um problema real.",
  },
  {
    year: "2026",
    title: "Campeão em 2 hackathons (2025–2026)",
    description:
      "Do AI Builders ao TRAE.AI: consistência em execução, arquitetura e entrega sob pressão no intervalo de um ano.",
  },
] as const

export function TimelineSection() {
  return (
    <section id="timeline" aria-label="Timeline Profissional" className="py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="TRAJETÓRIA"
          title="Evolução consistente com entregas cada vez mais relevantes."
          description="Uma linha do tempo enxuta, mostrando progressão técnica, responsabilidades e projetos que exigem maturidade."
        />

        <div className="mt-10 grid gap-8">
          <div className="relative rounded-[var(--radius-card)] border border-white/10 bg-white/3 p-6 sm:p-8">
            <div className="absolute left-[19px] top-8 h-[calc(100%-64px)] w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
            <div className="grid gap-8">
              {timeline.map((item, idx) => (
                <Reveal key={`${item.year}-${item.title}`} delay={idx * 0.05}>
                  <TimelineItem {...item} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
