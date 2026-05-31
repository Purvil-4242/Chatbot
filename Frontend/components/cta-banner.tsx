import { Button } from '@/components/ui/button'

interface CTABannerProps {
  title: string
  subtitle: string
  primaryText?: string
  secondaryText?: string
}

export function CTABanner({ title, subtitle, primaryText = 'Book Tour', secondaryText = 'View Plans' }: CTABannerProps) {
  return (
    <section className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg opacity-90 mb-8">{subtitle}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" variant="secondary">
            {primaryText}
          </Button>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {secondaryText}
          </Button>
        </div>
      </div>
    </section>
  )
}
