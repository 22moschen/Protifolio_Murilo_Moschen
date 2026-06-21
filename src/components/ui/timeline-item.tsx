import { cn } from "@/lib/cn"

export function TimelineItem({
  year,
  title,
  description,
  className,
}: {
  year: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn("relative pl-10", className)}>
      <div className="absolute left-0 top-0 flex h-full w-10 items-start justify-center">
        <div className="mt-1 size-2.5 rounded-full bg-white/70 shadow-[0_0_0_4px_rgba(255,255,255,0.06)]" />
      </div>
      <p className="text-xs font-medium tracking-[0.16em] text-white/60">{year}</p>
      <p className="mt-2 text-base font-semibold tracking-tight text-white">{title}</p>
      {description ? (
        <p className="mt-2 text-sm leading-relaxed text-white/70">{description}</p>
      ) : null}
    </div>
  )
}

