import { LucideIcon } from 'lucide-react'

interface AmenityCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function AmenityCard({ icon: Icon, title, description }: AmenityCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-border">
      <div className="flex justify-center mb-4">
        <div className="bg-accent/10 p-3 rounded-lg">
          <Icon className="w-8 h-8 text-accent" />
        </div>
      </div>
      <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
      <p className="text-sm text-foreground/70">{description}</p>
    </div>
  )
}
