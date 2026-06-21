import { cn } from "@/lib/cn"

export function ProjectVideo({
  src,
  title,
  className,
}: {
  src: string
  title: string
  className?: string
}) {
  return (
    <div className={cn("glass overflow-hidden rounded-[var(--radius-card)]", className)}>
      <div className="relative aspect-[16/10] w-full bg-[radial-gradient(700px_360px_at_20%_10%,rgba(110,231,255,0.1),transparent_60%),radial-gradient(700px_360px_at_80%_75%,rgba(124,58,237,0.12),transparent_55%)] p-3">
        <video
          controls
          playsInline
          preload="metadata"
          className="h-full w-full rounded-2xl border border-white/10 bg-black object-contain"
          aria-label={`Vídeo do projeto ${title}`}
        >
          <source src={src} />
        </video>
      </div>
    </div>
  )
}

