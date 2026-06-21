import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Sparkles, Video } from "lucide-react"
import type { Project } from "@/data/projects"
import { cn } from "@/lib/cn"

export function ProjectCard({
  project,
  from,
  className,
}: {
  project: Project
  from?: string
  className?: string
}) {
  const hasImage = Boolean(project.image)
  const href = from
    ? `/projetos/${project.slug}?from=${encodeURIComponent(from)}`
    : `/projetos/${project.slug}`

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/3 transition hover:border-white/18",
        className,
      )}
    >
      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_20%_10%,rgba(110,231,255,0.16),transparent_60%),radial-gradient(900px_550px_at_80%_40%,rgba(124,58,237,0.18),transparent_55%)]" />
      </div>

      <div className="relative">
        <Link
          href={href}
          className="focus-ring absolute inset-0 z-10 rounded-[var(--radius-card)]"
          aria-label={`Abrir projeto: ${project.title}`}
        />

        <div className="grid gap-0 md:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium tracking-[0.16em] text-white/60">
                {project.year} · {project.category}
              </p>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70">
                <Sparkles className="size-3.5" />
                <span>Case</span>
              </div>
            </div>

            <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#6ee7ff]">{project.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.technologies.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-white/70"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.highlights.slice(0, 2).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#6ee7ff]/15 bg-[#6ee7ff]/8 px-3 py-1 text-xs text-[#b9f6ff]"
                >
                  {item}
                </span>
              ))}
              {project.video ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-white/70">
                  <Video className="size-3.5" />
                  Vídeo
                </span>
              ) : null}
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition group-hover:text-white">
              Ver detalhes
              <ArrowUpRight className="size-4" />
            </div>
          </div>

          <div className="relative min-h-56 border-t border-white/10 md:min-h-full md:border-l md:border-t-0">
            {hasImage ? (
              <div className="relative h-full min-h-56 bg-[radial-gradient(520px_260px_at_20%_10%,rgba(110,231,255,0.12),transparent_60%),radial-gradient(520px_260px_at_80%_80%,rgba(124,58,237,0.14),transparent_55%)] p-4">
                <div className="glass relative h-full min-h-48 overflow-hidden rounded-2xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-contain p-2 transition duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            ) : (
              <div className="grid h-full place-items-center p-8">
                <div className="grid-dots size-full rounded-2xl border border-white/10 bg-[radial-gradient(500px_300px_at_35%_20%,rgba(110,231,255,0.16),transparent_60%),radial-gradient(600px_350px_at_75%_65%,rgba(124,58,237,0.18),transparent_55%)] p-6">
                  <div className="glass flex h-full items-end rounded-2xl p-5">
                    <p className="text-sm font-medium text-white/80">
                      Visual moderno mesmo sem imagem disponível
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
