import { cn } from "@/lib/cn"

export function CTASection({
  title,
  description,
  children,
  className,
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/3 p-7 sm:p-10",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-[#6ee7ff]/18 blur-3xl" />
        <div className="absolute -bottom-28 -right-20 size-80 rounded-full bg-[#7c3aed]/20 blur-3xl" />
      </div>
      <div className="relative">
        <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {title}
        </h3>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {description}
          </p>
        ) : null}
        <div className="mt-7 flex flex-wrap gap-3">{children}</div>
      </div>
    </div>
  )
}

