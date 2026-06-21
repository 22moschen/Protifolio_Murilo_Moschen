"use client"

import { motion } from "framer-motion"
import { Globe, Rocket, Smartphone, Trophy, Users } from "lucide-react"
import { Container } from "@/components/shared/container"
import { SectionTitle } from "@/components/shared/section-title"

const results = [
  {
    icon: Trophy,
    value: "2",
    title: "Hackathons Vencidos",
    description:
      "Primeiro lugar em competições de inovação e desenvolvimento de soluções digitais.",
  },
  {
    icon: Rocket,
    value: "10+",
    title: "Projetos Entregues",
    description:
      "Aplicações web, sistemas SaaS, plataformas institucionais e produtos digitais.",
  },
  {
    icon: Globe,
    value: "Brasil + Exterior",
    title: "Projetos Nacionais e Internacionais",
    description:
      "Experiência em produtos utilizados por públicos de diferentes mercados.",
  },
  {
    icon: Smartphone,
    value: "Web + Mobile",
    title: "Experiência Multiplataforma",
    description:
      "Desenvolvimento de aplicações web modernas e aplicativos mobile.",
  },
  {
    icon: Users,
    value: "Liderança Técnica",
    title: "Gestão de Equipes",
    description:
      "Coordenação de projetos, definição de arquitetura e tomada de decisões técnicas.",
  },
] as const

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.2, 0.8, 0.2, 1] as const,
    },
  },
}

export function ResultsSection() {
  return (
    <section aria-label="Resultados" className="py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="RESULTADOS"
          title="Números que refletem execução, consistência e entrega."
          description="Projetos reais, premiações, liderança técnica e experiências construídas ao longo da minha trajetória como desenvolvedor Full Stack."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5"
        >
          {results.map((result) => {
            const Icon = result.icon

            return (
              <motion.article
                key={result.title}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.22)",
                }}
                transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                className="glass group relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.14)]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-[radial-gradient(580px_280px_at_20%_10%,rgba(110,231,255,0.14),transparent_60%),radial-gradient(560px_260px_at_85%_85%,rgba(124,58,237,0.16),transparent_55%)]" />
                </div>

                <div className="relative">
                  <div className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/85">
                    <Icon className="size-5" />
                  </div>

                  <p className="mt-7 text-3xl font-semibold tracking-tight text-[#6ee7ff] sm:text-4xl">
                    {result.value}
                  </p>
                  <h3 className="mt-3 text-base font-semibold tracking-tight text-white">
                    {result.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/68">
                    {result.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}

