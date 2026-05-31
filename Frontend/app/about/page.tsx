import { CTABanner } from '@/components/cta-banner'
import { Lightbulb, Target, Heart } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously innovate to provide the best coworking experience with cutting-edge facilities.',
    },
    {
      icon: Heart,
      title: 'Community',
      description: 'We build vibrant communities where professionals connect, collaborate, and grow together.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect, from amenities to customer service.',
    },
  ]

  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Cowork</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Redefining the future of work with premium coworking spaces.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">Our Story</h2>
          <div className="space-y-6 text-foreground/70 text-lg">
            <p>
              Cowork was founded in 2018 with a vision to transform how professionals work. We believed that
              workspace is more than just a desk and chair—it&apos;s a community, a culture, and an experience.
            </p>
            <p>
              What started as a single coworking space in Mumbai has grown into a network of premium locations
              across India&apos;s major business hubs. Today, we are home to over 5,000 happy members from diverse
              backgrounds and industries.
            </p>
            <p>
              Our mission is simple: to provide flexible, affordable, and inspiring workspaces where individuals
              and teams can thrive. We are committed to creating an environment that fosters collaboration,
              innovation, and personal growth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-foreground/70">
                To provide flexible, innovative, and community-driven coworking spaces that empower professionals
                to achieve their goals and build meaningful connections.
              </p>
            </div>
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-foreground/70">
                To be the most trusted and preferred coworking brand in India, where entrepreneurs, freelancers,
                and businesses find the perfect environment to grow and succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div key={idx} className="bg-card rounded-lg p-8 text-center border border-border hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-4">
                    <div className="bg-accent/10 p-4 rounded-lg">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">5000+</h3>
              <p className="opacity-90">Happy Members</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">3</h3>
              <p className="opacity-90">Premium Locations</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">6+</h3>
              <p className="opacity-90">Years of Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">100%</h3>
              <p className="opacity-90">Member Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh Kumar',
                role: 'Founder & CEO',
                description: 'Serial entrepreneur with 15+ years of experience in real estate and hospitality.',
              },
              {
                name: 'Priya Desai',
                role: 'COO',
                description: 'Operations expert with a passion for building world-class facilities and experiences.',
              },
              {
                name: 'Amit Singh',
                role: 'Head of Sales',
                description: 'Business development professional committed to sustainable growth and member success.',
              },
            ].map((member, idx) => (
              <div key={idx} className="bg-card rounded-lg p-8 text-center border border-border hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 bg-accent/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-1">{member.name}</h3>
                <p className="text-sm font-semibold text-accent mb-3">{member.role}</p>
                <p className="text-foreground/70 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Join Our Community"
        subtitle="Be part of a thriving ecosystem of innovators, entrepreneurs, and professionals."
      />
    </main>
  )
}
