interface InsightCardProps {
  title: string
  message: string
  variant?: "default" | "info" | "highlight"
}

export function InsightCard({ title, message, variant = "default" }: InsightCardProps) {
  const variantStyles = {
    default: "bg-primary/5 border-primary/20",
    info: "bg-accent/5 border-accent/20",
    highlight: "bg-secondary/5 border-secondary/20",
  }

  return (
    <div className={`p-6 rounded-2xl border ${variantStyles[variant]} card-soft`}>
      <h4 className="font-semibold text-foreground mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{message}</p>
    </div>
  )
}
