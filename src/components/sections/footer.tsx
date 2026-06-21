import Link from "next/link"
import { Container } from "@/components/shared/container"
import { socialConfig } from "@/config/social"

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} Murilo Oliveira. Todos os direitos reservados.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link
            href={socialConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-full text-white/70 transition hover:text-white"
          >
            LinkedIn
          </Link>
          <Link
            href={socialConfig.github}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-full text-white/70 transition hover:text-white"
          >
            GitHub
          </Link>
          <Link
            href={socialConfig.instagram}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-full text-white/70 transition hover:text-white"
          >
            Instagram
          </Link>
          <Link
            href={socialConfig.email}
            className="focus-ring rounded-full text-white/70 transition hover:text-white"
          >
            E-mail
          </Link>
        </div>
      </Container>
    </footer>
  )
}
