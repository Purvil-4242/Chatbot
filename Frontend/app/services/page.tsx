'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ServiceCard } from '@/components/service-card'
import { CTABanner } from '@/components/cta-banner'

export default function ServicesPage() {
  const [isYearly, setIsYearly] = useState(false)

  const servicesData = [
    {
      id: 1,
      title: 'Hot Desk',
      description: 'Flexible seating in shared spaces. Perfect for freelancers and mobile professionals.',
      image: '/images/service-hot-desk.jpg',
      priceMonthly: '₹5,000',
      priceYearly: '₹50,000',
      features: [
        'Flexible seating arrangement',
        '24/7 access to facilities',
        'High-speed WiFi',
        'Complimentary coffee & tea',
        'Access to networking events',
        'Email support',
      ],
    },
    {
      id: 2,
      title: 'Dedicated Desk',
      description: 'Your own permanent desk in a shared office. Great for startups and small teams.',
      image: '/images/service-dedicated-desk.jpg',
      priceMonthly: '₹12,000',
      priceYearly: '₹120,000',
      features: [
        'Personalized desk setup',
        '24/7 access to facilities',
        'Priority email support',
        'Free parking (limited)',
        'Monthly networking lunches',
        'Free printing & scanning',
      ],
    },
    {
      id: 3,
      title: 'Private Office',
      description: 'Fully furnished office space. Ideal for growing companies and confidential work.',
      image: '/images/service-private-office.jpg',
      priceMonthly: '₹30,000',
      priceYearly: '₹300,000',
      features: [
        'Complete privacy & lockable door',
        '24/7 access to facilities',
        'Dedicated account manager',
        'Free parking for all staff',
        'Customized branding options',
        'Priority phone & email support',
      ],
    },
    {
      id: 4,
      title: 'Meeting Rooms',
      description: 'Professional meeting and event spaces. Available on hourly or daily basis.',
      image: '/images/service-meeting-room.jpg',
      priceMonthly: '₹2,000/hr',
      priceYearly: '₹1,600/hr',
      features: [
        'Fully equipped with AV setup',
        'Catering service available',
        'Flexible hourly bookings',
        'Parking for guests',
        'High-speed WiFi included',
        'Professional ambiance',
      ],
    },
  ]

  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Flexible workspace solutions tailored to your needs and budget.
          </p>
        </div>
      </section>

      {/* Pricing Toggle */}
      <section className="py-8 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center gap-4">
            <span className={`text-sm font-semibold ${!isYearly ? 'text-primary' : 'text-foreground/60'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isYearly ? 'bg-accent' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isYearly ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold ${isYearly ? 'text-primary' : 'text-foreground/60'}`}>
              Yearly Billing
              <span className="text-xs ml-2 text-accent">(Save 20%)</span>
            </span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map(service => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                price={isYearly ? `${service.priceYearly}/yr` : `${service.priceMonthly}/mo`}
                features={service.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Service Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-4 font-bold text-primary">Feature</th>
                  <th className="text-center py-4 px-4 font-bold text-primary">Hot Desk</th>
                  <th className="text-center py-4 px-4 font-bold text-primary">Dedicated</th>
                  <th className="text-center py-4 px-4 font-bold text-primary">Private</th>
                  <th className="text-center py-4 px-4 font-bold text-primary">Meeting Room</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: '24/7 Access', hot: true, dedicated: true, private: true, meeting: false },
                  { feature: 'WiFi Included', hot: true, dedicated: true, private: true, meeting: true },
                  { feature: 'Free Coffee & Tea', hot: true, dedicated: true, private: true, meeting: false },
                  { feature: 'Parking', hot: false, dedicated: true, private: true, meeting: true },
                  { feature: 'Priority Support', hot: false, dedicated: true, private: true, meeting: false },
                  { feature: 'Private Space', hot: false, dedicated: false, private: true, meeting: false },
                  { feature: 'AV Equipment', hot: false, dedicated: false, private: true, meeting: true },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-primary/5">
                    <td className="py-4 px-4 font-semibold text-foreground">{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {row.hot ? <span className="text-accent font-bold">✓</span> : <span className="text-muted-foreground">–</span>}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.dedicated ? <span className="text-accent font-bold">✓</span> : <span className="text-muted-foreground">–</span>}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.private ? <span className="text-accent font-bold">✓</span> : <span className="text-muted-foreground">–</span>}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.meeting ? <span className="text-accent font-bold">✓</span> : <span className="text-muted-foreground">–</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Find the Perfect Plan for Your Business"
        subtitle="Not sure which plan is right for you? Schedule a consultation with our team."
      />
    </main>
  )
}
