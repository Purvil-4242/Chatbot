'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ServiceCard } from '@/components/service-card'
import { AmenityCard } from '@/components/amenity-card'
import { TestimonialCard } from '@/components/testimonial-card'
import { CTABanner } from '@/components/cta-banner'
import { Wifi, Clock, Coffee, Users, MapPin, ArrowRight } from 'lucide-react'

export default function Home() {
  const services = [
    {
      id: 1,
      title: 'Hot Desk',
      description: 'Flexible seating in shared spaces. Perfect for freelancers and mobile professionals.',
      image: '/images/service-hot-desk.jpg',
      price: '₹5,000/mo',
      features: ['Flexible hours', '24/7 access', 'High-speed WiFi', 'Coffee & tea included'],
    },
    {
      id: 2,
      title: 'Dedicated Desk',
      description: 'Your own permanent desk in a shared office. Great for startups and small teams.',
      image: '/images/service-dedicated-desk.jpg',
      price: '₹12,000/mo',
      features: ['Personalized setup', '24/7 access', 'Priority support', 'Free parking'],
    },
    {
      id: 3,
      title: 'Private Office',
      description: 'Fully furnished office space. Ideal for growing companies and confidential work.',
      image: '/images/service-private-office.jpg',
      price: '₹30,000/mo',
      features: ['Complete privacy', 'Lockable door', 'Meeting rooms', 'IT support'],
    },
    {
      id: 4,
      title: 'Meeting Rooms',
      description: 'Professional meeting and event spaces. Available on hourly or daily basis.',
      image: '/images/service-meeting-room.jpg',
      price: '₹2,000/hr',
      features: ['AV equipment', 'Catering available', 'Flexible duration', 'Professional setting'],
    },
  ]

  const amenities = [
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: 'Blazing fast internet with 99.9% uptime guarantee for seamless work.',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Work on your schedule. Full access to facilities round the clock.',
    },
    {
      icon: Coffee,
      title: 'Premium Cafeteria',
      description: 'Complimentary coffee, tea, and snacks throughout the day.',
    },
    {
      icon: Users,
      title: 'Networking Events',
      description: 'Monthly events to connect with professionals and grow your network.',
    },
    {
      icon: MapPin,
      title: 'Prime Locations',
      description: 'Strategically located in business districts across major cities.',
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Dedicated support team available to assist your workspace needs.',
    },
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Founder, TechStart',
      quote:
        'Cowork helped us scale from a two-person startup to a thriving team. The community here is incredible!',
      avatar: '/images/testimonial-1.jpg',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      role: 'Freelance Designer',
      quote:
        'The flexibility and professionalism of Cowork is unmatched. Perfect for my freelance design business.',
      avatar: '/images/testimonial-2.jpg',
      rating: 5,
    },
    {
      name: 'Sarah Miller',
      role: 'Consultant, Global Corp',
      quote:
        'Best coworking space I have worked in. Great amenities and an amazing team running the place.',
      avatar: '/images/testimonial-3.jpg',
      rating: 5,
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
              Find Your Perfect Workspace
            </h1>
            <p className="text-lg text-foreground/70 mb-8 text-balance">
              Premium coworking spaces with flexible plans, state-of-the-art amenities, and vibrant communities. Start your free trial today!
            </p>
            <div className="flex gap-4 flex-wrap">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Book a Tour
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline">
                View Plans
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full min-h-96">
            <Image
              src="/images/hero.jpg"
              alt="Modern coworking space"
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Choose the workspace that fits your needs, from flexible hot desks to dedicated private offices.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(service => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Choose Cowork?</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Experience the perfect blend of professionalism, flexibility, and community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((amenity, idx) => (
              <AmenityCard key={idx} {...amenity} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">What Our Members Say</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Join hundreds of satisfied professionals who have found their ideal workspace with us.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={idx} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Locations Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Locations</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Find a coworking space near you in India&apos;s top business hubs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                city: 'Mumbai',
                image: '/images/location-mumbai.jpg',
              },
              {
                city: 'Bangalore',
                image: '/images/location-bangalore.jpg',
              },
              {
                city: 'Delhi',
                image: '/images/location-delhi.jpg',
              },
            ].map((loc, idx) => (
              <div key={idx} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src={loc.image}
                    alt={loc.city}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 bg-card">
                  <h3 className="text-xl font-bold text-primary">{loc.city}</h3>
                  <Button variant="link" className="mt-2 p-0 h-auto text-accent">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTABanner
        title="Ready to Transform Your Work Experience?"
        subtitle="Join thousands of professionals who are already part of the Cowork community. Get 30% off your first month!"
      />
    </main>
  )
}
