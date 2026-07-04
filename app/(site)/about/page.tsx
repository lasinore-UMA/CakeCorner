import Link from 'next/link'
import { Heart, Award, Users } from 'lucide-react'

const stats = [
  { icon: Heart, value: '40+', label: 'Cakes Delivered' },
  { icon: Award, value: '5★', label: 'Average Rating' },
  { icon: Users, value: '1 yrs', label: 'Baking Since' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section bg-cream">
        <div className="container-inner">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Image */}
            <div className="flex-1 w-full max-w-md">
              <div className="rounded-3xl overflow-hidden bg-primary/20 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-3">👩‍🍳</div>
                  <p className="text-text-secondary text-sm font-medium">Himaya's photo here</p>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="flex-1">
              <p className="tag mb-4">Our Story</p>
              <h1 className="text-5xl font-bold text-text-primary mb-6">Meet Himaya</h1>
              <p className="text-text-secondary leading-relaxed mb-5">
                What started as a passion for baking in a small home kitchen has grown into
                The Cake Corner, a place where every cake tells a story. Himaya pours her
                heart into every layer, every detail, and every delivery, making sure your
                celebration tastes as beautiful as it looks.
              </p>
              <p className="text-text-secondary leading-relaxed mb-8">
                From intimate birthday treats to grand wedding centerpieces, she believes every
                occasion deserves something truly special. No two cakes are ever the same
                because no two stories are.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-10">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={16} className="text-primary" />
                      <span className="font-display font-bold text-3xl text-primary">{value}</span>
                    </div>
                    <span className="text-text-muted text-xs font-medium uppercase tracking-wide">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-inner">
          <div className="text-center mb-12">
            <p className="tag mb-3">What We Believe</p>
            <h2 className="text-4xl font-bold text-text-primary">The Cake Corner Promise</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Fresh Ingredients Only', desc: 'We source the best local ingredients and bake everything fresh no frozen layers, no shortcuts.' },
              { title: 'Your Vision, Our Craft', desc: 'We listen to your story, your theme, your idea and translate it into a cake that\'s uniquely yours.' },
              { title: 'A Joy to Unwrap', desc: 'From the packaging to the first slice, the entire experience is designed to delight.' },
            ].map(({ title, desc }) => (
              <div key={title} className="text-center p-8 rounded-2xl bg-cream">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-5">
                  <div className="w-3 h-3 rounded-full bg-gold" />
                </div>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-3">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-cream-dark">
        <div className="container-inner text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-3">Ready to work together?</h2>
          <p className="text-text-secondary mb-6">Place your order and let's create something beautiful.</p>
          <Link href="/contact" className="btn-primary">Order a Cake</Link>
        </div>
      </section>
    </>
  )
}
