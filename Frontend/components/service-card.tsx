import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import Image from 'next/image'

interface ServiceCardProps {
  title: string
  description: string
  image: string
  price: string
  features: string[]
}

export function ServiceCard({ title, description, image, price, features }: ServiceCardProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-border">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
        <p className="text-foreground/70 text-sm mb-4">{description}</p>

        {/* Price */}
        <div className="mb-4">
          <p className="text-2xl font-bold text-accent">{price}</p>
        </div>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
              <Check className="w-4 h-4 text-accent" />
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          Learn More
        </Button>
      </div>
    </div>
  )
}
