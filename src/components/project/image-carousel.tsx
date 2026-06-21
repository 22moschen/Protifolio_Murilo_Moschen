"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/cn"

export function ImageCarousel({
  images,
  alt,
  className,
}: {
  images: string[]
  alt: string
  className?: string
}) {
  const items = useMemo(() => images.filter(Boolean), [images])
  const [index, setIndex] = useState(0)
  const current = items[index] ?? items[0]

  function prev() {
    setIndex((i) => (i - 1 + items.length) % items.length)
  }

  function next() {
    setIndex((i) => (i + 1) % items.length)
  }

  if (!items.length) return null

  return (
    <div className={cn("space-y-4", className)}>
      <div className="glass relative overflow-hidden rounded-[var(--radius-card)]">
        <div className="relative aspect-[16/10] w-full bg-[radial-gradient(700px_360px_at_20%_10%,rgba(110,231,255,0.1),transparent_60%),radial-gradient(700px_360px_at_80%_75%,rgba(124,58,237,0.12),transparent_55%)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.995 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.005 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                className="object-contain p-3"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {items.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Imagem anterior"
              className="focus-ring absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/12 bg-black/40 text-white/80 backdrop-blur transition hover:bg-black/55 hover:text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próxima imagem"
              className="focus-ring absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/12 bg-black/40 text-white/80 backdrop-blur transition hover:bg-black/55 hover:text-white"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        ) : null}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {items.length > 1 ? (
        <div className="flex gap-2 overflow-auto pb-1">
          {items.map((src, i) => {
            const active = i === index
            return (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Abrir imagem ${i + 1}`}
                aria-current={active}
                className={cn(
                  "focus-ring glass relative h-14 w-24 flex-none overflow-hidden rounded-xl transition",
                  active ? "border-white/25" : "border-white/10 hover:border-white/18",
                )}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
