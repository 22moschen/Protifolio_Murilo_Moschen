import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react"
import { ImageCarousel } from "@/components/project/image-carousel"
import { ProjectPreviewModal } from "@/components/project/project-preview-modal"
import { ProjectVideo } from "@/components/project/project-video"
import { Container } from "@/components/shared/container"
import { Navbar } from "@/components/shared/navbar"
import { Reveal } from "@/components/shared/reveal"
import { Footer } from "@/components/sections/footer"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { projects } from "@/data/projects"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const resolvedParams = await params
  const project = projects.find((p) => p.slug === resolvedParams.slug)
  if (!project) return {}

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projetos/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${siteConfig.name}`,
      description: project.description,
      url: `${siteConfig.url}/projetos/${project.slug}`,
      images: project.image ? [project.image] : [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${siteConfig.name}`,
      description: project.description,
      images: project.image ? [project.image] : [siteConfig.ogImage],
    },
  }
}

function getSafeReturnTo(value: unknown) {
  if (typeof value !== "string") return "/projetos"
  if (!value.startsWith("/")) return "/projetos"
  if (value.startsWith("//")) return "/projetos"
  return value
}

export default async function ProjectDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}) {
  const resolvedParams = await params
  const resolvedSearchParams = await searchParams

  const project = projects.find((p) => p.slug === resolvedParams.slug)
  if (!project) notFound()

  const hasGallery = Boolean(project.gallery?.length)
  const primaryImage = project.image || project.gallery?.[0]
  const returnTo = getSafeReturnTo(resolvedSearchParams?.from)

  return (
    <>
      <Navbar />
      <main className="py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-sm text-white/60">
              <Link
                href={returnTo}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-1.5 text-sm text-white/80 transition hover:border-white/18 hover:bg-white/6 hover:text-white"
              >
                <ArrowLeft className="size-4" />
                Voltar
              </Link>
              <span aria-hidden className="text-white/35">
                ·
              </span>
              <Link
                href="/projetos"
                className="focus-ring rounded-full px-2 py-1 transition hover:bg-white/5 hover:text-white"
              >
                Projetos
              </Link>
              <span aria-hidden>·</span>
              <span className="text-white/80">{project.title}</span>
            </div>

            <Link
              href="/projetos"
              className="focus-ring hidden rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/80 transition hover:border-white/18 hover:bg-white/6 hover:text-white sm:inline-flex"
            >
              Ver todos
            </Link>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="space-y-6">
              <Reveal>
                <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-3 text-sm font-medium text-[#6ee7ff]">{project.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                  {project.longDescription}
                </p>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <div
                      key={item}
                      className="glass rounded-2xl border border-[#6ee7ff]/10 px-4 py-3 text-sm text-white/78"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1} className="flex flex-wrap gap-3">
                {project.demo ? (
                  <Button href={project.demo} target="_blank" rel="noreferrer">
                    Ver online <ArrowUpRight className="size-4" />
                  </Button>
                ) : null}
                {project.demo ? (
                  <ProjectPreviewModal
                    title={project.title}
                    demoUrl={project.demo}
                    embedUrl={project.embedUrl}
                  />
                ) : null}
                {project.github ? (
                  <Button href={project.github} target="_blank" rel="noreferrer" variant="secondary">
                    GitHub <GitBranch className="size-4" />
                  </Button>
                ) : null}
              </Reveal>

              {project.slug === "revista-trivento" ? (
                <Reveal delay={0.12}>
                  <div className="glass rounded-[var(--radius-card)] p-6">
                    <p className="text-sm font-semibold text-white">Prova de credibilidade</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      A imagem abaixo mostra meu nome na plataforma como Líder da Equipe de
                      Desenvolvimento.
                    </p>
                  </div>
                </Reveal>
              ) : null}
            </div>

            <div className="space-y-4">
              <Reveal>
                {hasGallery ? (
                  <ImageCarousel images={project.gallery ?? []} alt={project.title} />
                ) : primaryImage ? (
                  <div className="glass relative overflow-hidden rounded-[var(--radius-card)]">
                    <div className="relative aspect-[16/10] w-full bg-[radial-gradient(700px_360px_at_20%_10%,rgba(110,231,255,0.1),transparent_60%),radial-gradient(700px_360px_at_80%_75%,rgba(124,58,237,0.12),transparent_55%)]">
                      <Image
                        src={primaryImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 900px"
                        className="object-contain p-3"
                        priority
                      />
                    </div>
                  </div>
                ) : (
                  <div className="glass grid aspect-[16/9] place-items-center rounded-[var(--radius-card)] p-10">
                    <p className="text-sm text-white/70">Sem imagens disponíveis.</p>
                  </div>
                )}
              </Reveal>

              {project.video ? (
                <Reveal delay={0.04}>
                  <ProjectVideo src={project.video} title={project.title} />
                </Reveal>
              ) : null}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
