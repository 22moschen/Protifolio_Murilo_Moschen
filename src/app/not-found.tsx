import Link from "next/link"

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6">
      <div className="glass w-full max-w-lg rounded-[var(--radius-card)] p-8 text-center">
        <p className="text-sm text-white/70">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Página não encontrada</h1>
        <p className="mt-3 text-sm text-white/70">
          Se você chegou aqui por um link, ele pode estar desatualizado.
        </p>
        <Link
          href="/"
          className="focus-ring mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Voltar para o início
        </Link>
      </div>
    </div>
  )
}

