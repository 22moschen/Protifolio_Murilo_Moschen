import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/shared/container"
import { Button } from "@/components/ui/button"

const links = [
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#timeline", label: "Timeline" },
  { href: "#contato", label: "Contato" },
] as const

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-black/30 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="relative size-8 overflow-hidden rounded-full border border-white/10 bg-white/5">
            <Image
              src="/projects/imgperfilpngtranspatenteia.png"
              alt="Murilo Oliveira"
              fill
              sizes="32px"
              className="object-cover"
              priority
            />
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            Murilo Oliveira
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href="#contato"
            variant="secondary"
            size="sm"
            className="hidden md:inline-flex"
          >
            Entrar em contato
          </Button>
          <Button href="#projetos" size="sm">
            Ver projetos
          </Button>
        </div>
      </Container>
    </header>
  )
}

