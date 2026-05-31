import { AmenityCard } from '@/components/amenity-card'
import { CTABanner } from '@/components/cta-banner'
import {
  Wifi,
  Clock,
  Coffee,
  Users,
  Zap,
  Shield,
  Monitor,
  Printer,
  Lightbulb,
  Leaf,
  Armchair,
  Dumbbell,
} from 'lucide-react'

export default function AmenitiesPage() {
  const amenities = [
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: 'Blazing fast 1Gbps internet with 99.9% uptime guarantee for seamless work.',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Work on your schedule. Full access to facilities and amenities round the clock.',
    },
    {
      icon: Coffee,
      title: 'Premium Cafeteria',
      description: 'Unlimited complimentary coffee, tea, snacks, and fresh juice throughout the day.',
    },
    {
      icon: Users,
      title: 'Networking Events',
      description: 'Monthly workshops, seminars, and networking events to connect with professionals.',
    },
    {
      icon: Monitor,
      title: 'Tech Facilities',
      description: 'State-of-the-art equipment including large displays, scanners, and printers.',
    },
    {
      icon: Zap,
      title: 'Power Backup',
      description: 'Uninterrupted power supply with backup generators for continuous operations.',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'CCTV surveillance, secure access control, and 24/7 security personnel.',
    },
    {
      icon: Armchair,
      title: 'Comfortable Seating',
      description: 'Ergonomic chairs and desks designed for optimal comfort and productivity.',
    },
    {
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'On-site gym facilities to keep you healthy and energized during work.',
    },
    {
      icon: Lightbulb,
      title: 'Meeting Rooms',
      description: 'Well-equipped meeting and conference rooms with latest AV technology.',
    },
    {
      icon: Leaf,
      title: 'Green Spaces',
      description: 'Landscaped outdoor areas for relaxation and rejuvenation during breaks.',
    },
    {
      icon: Printer,
      title: 'Free Printing',
      description: 'Unlimited black & white and color printing, copying, and scanning.',
    },
  ]

  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Premium Amenities</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Everything you need for a productive and comfortable work environment.
          </p>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((amenity, idx) => (
              <AmenityCard key={idx} {...amenity} />
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Why Our Amenities Stand Out
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary">Designed for Success</h3>
              <p className="text-foreground/70">
                Every amenity in our coworking spaces is carefully chosen to enhance your productivity
                and well-being. From ergonomic furniture to advanced technology, we have it all.
              </p>
              <ul className="space-y-2 text-foreground/70">
                <li>✓ Modern and well-maintained facilities</li>
                <li>✓ Regular upgrades and improvements</li>
                <li>✓ Sustainable and eco-friendly practices</li>
                <li>✓ Dedicated facilities team</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary">Community First</h3>
              <p className="text-foreground/70">
                Beyond physical amenities, we focus on building a vibrant community of professionals
                where collaboration and innovation thrive.
              </p>
              <ul className="space-y-2 text-foreground/70">
                <li>✓ Regular networking events</li>
                <li>✓ Professional development workshops</li>
                <li>✓ Community social gatherings</li>
                <li>✓ Skill-sharing sessions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Experience Premium Coworking"
        subtitle="Visit one of our spaces and see our amenities in action. Book a tour today!"
      />
    </main>
  )
}
