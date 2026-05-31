import { LocationCard } from '@/components/location-card'
import { CTABanner } from '@/components/cta-banner'

export default function LocationsPage() {
  const locations = [
    {
      name: 'Mumbai - Bandra',
      address: '123 Business District, Bandra West, Mumbai 400050',
      image: '/images/location-mumbai.jpg',
      services: ['Hot Desk', 'Dedicated Desk', 'Private Office', 'Meeting Rooms'],
    },
    {
      name: 'Bangalore - Whitefield',
      address: '456 Tech Park, Whitefield, Bangalore 560066',
      image: '/images/location-bangalore.jpg',
      services: ['Hot Desk', 'Dedicated Desk', 'Private Office', 'Meeting Rooms'],
    },
    {
      name: 'Delhi - Gurgaon',
      address: '789 Corporate Avenue, DLF Cyber City, Gurgaon 122002',
      image: '/images/location-delhi.jpg',
      services: ['Hot Desk', 'Dedicated Desk', 'Private Office', 'Meeting Rooms'],
    },
  ]

  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Locations</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Premium coworking spaces in India&apos;s most vibrant business hubs.
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {locations.map((location, idx) => (
              <LocationCard key={idx} {...location} />
            ))}
          </div>
        </div>
      </section>

      {/* Locations Details */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Choose Your Preferred Location
          </h2>
          <div className="space-y-8">
            {locations.map((location, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{location.name}</h3>
                    <p className="text-foreground/70 text-sm">{location.address}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Available Services</h4>
                    <ul className="space-y-1 text-sm text-foreground/70">
                      {location.services.map((service, i) => (
                        <li key={i}>✓ {service}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Quick Info</h4>
                    <ul className="space-y-1 text-sm text-foreground/70">
                      <li>✓ 24/7 Access</li>
                      <li>✓ Free Parking</li>
                      <li>✓ WiFi Included</li>
                      <li>✓ Dining Options</li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expansion Info */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Coming Soon</h2>
          <p className="text-lg text-foreground/70 mb-8">
            We&apos;re expanding rapidly! Cowork spaces are opening soon in Pune, Hyderabad, and Chennai.
            Sign up for updates to be the first to know about new locations.
          </p>
          <div className="flex gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="px-6 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-colors">
              Notify Me
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Find Your Cowork Space Today"
        subtitle="Visit one of our premium coworking locations and join our thriving community of professionals."
      />
    </main>
  )
}
