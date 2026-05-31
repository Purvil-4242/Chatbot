import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface LocationCardProps {
  name: string
  address: string
  image: string
  services: string[]
}

export function LocationCard({ name, address, image, services }: LocationCardProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-border">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2">{name}</h3>
        <p className="text-sm text-foreground/70 mb-4">{address}</p>

        {/* Services */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-2">Available Services:</p>
          <div className="flex flex-wrap gap-2">
            {services.map((service, idx) => (
              <span
                key={idx}
                className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          View Details
        </Button>
      </div>
    </div>
  )
}
