import { cn } from "@/lib/cn"

export function TechnologyCard({
  title,
  items,
  className,
}: {
  title: string
  items: readonly string[]
  className?: string
}) {
  return (
    <div className={cn("glass rounded-[var(--radius-card)] p-6", className)}>
      <p className="text-sm font-semibold tracking-tight text-white">{title}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-white/70"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
