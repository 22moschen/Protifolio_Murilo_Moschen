"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, CircleX, Expand, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProjectPreviewModal({
  title,
  demoUrl,
  embedUrl,
}: {
  title: string
  demoUrl: string
  embedUrl?: string
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Preview integrado <Expand className="size-4" />
      </Button>

      {open ? (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/78 px-3 py-4 backdrop-blur-md sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview do projeto ${title}`}
        >
          <div className="glass relative flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#050608] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="truncate text-xs text-white/55">
                  Visualização integrada ao portfólio
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button href={demoUrl} target="_blank" rel="noreferrer" size="sm">
                  Abrir em nova aba <ArrowUpRight className="size-4" />
                </Button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="focus-ring inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10 hover:text-white"
                  aria-label="Fechar preview"
                >
                  <CircleX className="size-5" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-black">
              <iframe
                src={embedUrl ?? demoUrl}
                title={`Preview de ${title}`}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-downloads"
              />

              <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur sm:inset-x-auto sm:right-4 sm:max-w-md">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 grid size-9 place-items-center rounded-xl border border-white/10 bg-white/6 text-white/80">
                    <Globe className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Observação</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      Alguns sites podem bloquear incorporação por política de segurança. Se isso
                      acontecer, use o botão para abrir a aplicação em nova aba.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

