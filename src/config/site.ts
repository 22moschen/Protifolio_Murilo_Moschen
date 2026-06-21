function getSiteUrl() {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (envUrl) return envUrl.replace(/\/$/, "")

  const vercelUrl = process.env.VERCEL_URL?.trim()
  if (vercelUrl) return `https://${vercelUrl.replace(/\/$/, "")}`

  return "http://localhost:3000"
}

export const siteConfig = {
  name: "Murilo Oliveira",
  title: "Murilo Oliveira — Desenvolvedor Full Stack",
  description:
    "Desenvolvedor Full Stack especializado em aplicações web modernas, sistemas escaláveis e experiências digitais de alta performance.",
  url: getSiteUrl(),
  locale: "pt-BR",
  ogImage: "/projects/imgperfilpngtranspatenteia.png",
} as const
