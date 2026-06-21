import Link from "next/link"
import type { ReactElement } from "react"
import { cn } from "@/lib/cn"

type ButtonVariant = "primary" | "secondary" | "ghost"

type BaseProps = {
  variant?: ButtonVariant
  size?: "sm" | "md" | "lg"
  className?: string
  children: React.ReactNode
}

type ButtonAsButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never
  }

type ButtonAsLinkProps = BaseProps & {
  href: string
  target?: string
  rel?: string
  onClick?: never
}

function isLinkProps(props: ButtonAsButtonProps | ButtonAsLinkProps): props is ButtonAsLinkProps {
  return typeof (props as ButtonAsLinkProps).href === "string"
}

export function Button(props: ButtonAsButtonProps): ReactElement
export function Button(props: ButtonAsLinkProps): ReactElement
export function Button(props: ButtonAsButtonProps | ButtonAsLinkProps) {
  const base =
    "focus-ring inline-flex items-center justify-center gap-2 rounded-full font-medium transition will-change-transform select-none"

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-white text-black hover:bg-white/90 active:translate-y-px",
    secondary: "glass text-white hover:border-white/20 hover:bg-white/6 active:translate-y-px",
    ghost: "text-white/80 hover:text-white hover:bg-white/5 active:translate-y-px",
  }

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-sm",
  }

  if (isLinkProps(props)) {
    const {
      variant = "primary",
      size = "md",
      className,
      children,
      href,
      target,
      rel,
    } = props

    const classes = cn(base, variants[variant], sizes[size], className)
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    )
  }

  const { variant = "primary", size = "md", className, children, ...buttonProps } = props
  const classes = cn(base, variants[variant], sizes[size], className)

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
