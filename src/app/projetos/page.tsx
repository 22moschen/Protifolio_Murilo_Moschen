import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/shared/container"
import { Navbar } from "@/components/shared/navbar"
import { Reveal } from "@/components/shared/reveal"
import { SectionTitle } from "@/components/shared/section-title"
import { ProjectCard } from "@/components/project/project-card"
import { Footer } from "@/components/sections/footer"
import { siteConfig } from "@/config/site"
import { projects } from "@/data/projects"

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos e cases com foco em produto, performance e escalabilidade.",
  alternates: {
    canonical: "/projetos",
  },
  openGraph: {
    title: `Projetos — ${siteConfig.name}`,
    description: "Projetos e cases com foco em produto, performance e escalabilidade.",
    url: `${siteConfig.url}/projetos`,
  },
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 sm:py-20">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <SectionTitle
              eyebrow="PROJETOS"
              title="Todos os projetos"
              description="Detalhes, tecnologias e contexto de entrega — tudo organizado para evolução futura."
            />
            <Link
              href="/#projetos"
              className="focus-ring hidden rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/80 transition hover:border-white/18 hover:bg-white/6 hover:text-white sm:inline-flex"
            >
              Voltar
            </Link>
          </div>

          <div className="mt-10 grid gap-5">
            {projects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.04}>
                <ProjectCard project={project} from="/projetos" />
              </Reveal>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
