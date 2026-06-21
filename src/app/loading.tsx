import Image from "next/image"

export default function Loading() {
  return (
    <div className="grid min-h-dvh place-items-center px-6">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="relative size-24 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <Image
            src="/projects/imgperfilpngtranspatenteia.png"
            alt="Murilo Oliveira"
            fill
            priority
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div className="space-y-2">
          <div className="mx-auto h-5 w-44 rounded-full bg-white/10" />
          <div className="mx-auto h-4 w-64 rounded-full bg-white/8" />
        </div>
        <div className="h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-[#6ee7ff] via-white/70 to-[#7c3aed]" />
        </div>
      </div>
    </div>
  )
}

