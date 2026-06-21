import Link from "next/link"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionTitle } from "@/components/shared/section-title"
import { ProjectCard } from "@/components/project/project-card"
import { featuredProjects } from "@/data/projects"

export function FeaturedProjectsSection() {
  return (
    <section id="projetos" aria-label="Projetos em Destaque" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow="PROJETOS"
            title="Casos reais com foco em produto, performance e credibilidade."
            description="A seção é gerada dinamicamente a partir de um único arquivo de dados, garantindo manutenção simples e escalabilidade."
          />

          <Link
            href="/projetos"
            className="focus-ring inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/80 transition hover:border-white/18 hover:bg-white/6 hover:text-white"
          >
            Ver todos
          </Link>
        </div>

        <div className="mt-10 grid gap-5">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <ProjectCard project={project} from="/#projetos" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
