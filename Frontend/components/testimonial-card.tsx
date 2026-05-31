import { Star } from 'lucide-react'
import Image from 'next/image'

interface TestimonialCardProps {
  name: string
  role: string
  quote: string
  avatar: string
  rating: number
}

export function TestimonialCard({ name, role, quote, avatar, rating }: TestimonialCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground mb-4 italic">"{quote}"</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden">
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-semibold text-foreground">{name}</p>
          <p className="text-sm text-foreground/60">{role}</p>
        </div>
      </div>
    </div>
  )
}
