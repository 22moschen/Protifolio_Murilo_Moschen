import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { CTASection } from "@/components/ui/cta-section"
import { Button } from "@/components/ui/button"
import { socialConfig } from "@/config/social"
import { BriefcaseBusiness, Camera, GitBranch, Mail, MessageCircle } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" aria-label="Contato" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <CTASection
            title="Vamos construir algo incrível juntos."
            description="Estou disponível para novos projetos, parcerias e oportunidades. Se você precisa de alguém que entrega com qualidade e pensa em produto, vamos conversar."
          >
            <Button href={socialConfig.whatsapp} target="_blank" rel="noreferrer" size="lg">
              <MessageCircle className="size-4" />
              WhatsApp
            </Button>
            <Button
              href={socialConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="lg"
            >
              <BriefcaseBusiness className="size-4" />
              LinkedIn
            </Button>
            <Button
              href={socialConfig.github}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="lg"
            >
              <GitBranch className="size-4" />
              GitHub
            </Button>
            <Button
              href={socialConfig.instagram}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="lg"
            >
              <Camera className="size-4" />
              Instagram
            </Button>
            <Button href={socialConfig.email} variant="ghost" size="lg">
              <Mail className="size-4" />
              E-mail
            </Button>
          </CTASection>
        </Reveal>
      </Container>
    </section>
  )
}
