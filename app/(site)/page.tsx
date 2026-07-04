import Link from 'next/link'
import { Star, Clock, Palette } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'

async function getFeaturedCakes() {
  const supabase = createClient()
  const { data } = await supabase
    .from('menu_items')
    .select('*')
    .eq('available', true)
    .limit(3)
  return data || []
}

const features = [
  { icon: Star, title: 'Made Fresh Daily', desc: 'Every cake is baked to order using premium ingredients no preservatives, no shortcuts.' },
  { icon: Palette, title: 'Custom Designs', desc: 'Share your vision and we\'ll bring it to life. Every cake is a one-of-a-kind creation.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'We understand your day matters. Reliable delivery so your celebration goes perfectly.' },
]

export default async function HomePage() {
  const cakes = await getFeaturedCakes()

  return (
    <>
      {/* Hero */}
      <section className="section bg-cream">
        <div className="container-inner">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Text */}
            <div className="flex-1 max-w-xl">
              <p className="tag mb-4">Handcrafted with Love</p>
              <h1 className="text-5xl lg:text-6xl font-bold leading-[1.1] text-text-primary mb-6">
                Sweet Moments,<br />
                <span className="text-primary">Beautifully Baked</span>
              </h1>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                Custom cakes for weddings, birthdays, and every occasion in between
                made fresh by Himaya with heart in every layer.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Order Your Cake</Link>
                <Link href="/menu" className="btn-outline">View Menu</Link>
              </div>
            </div>

            {/* Hero image placeholder */}
            <div className="flex-1 w-full max-w-lg">
              <div className="relative rounded-3xl overflow-hidden bg-primary/20 aspect-[4/3] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🎂</div>
                  <p className="text-text-secondary text-sm font-medium">Your beautiful cake photo here</p>
                  <p className="text-text-muted text-xs mt-1">Upload via Supabase Storage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-inner">
          <div className="text-center mb-12">
            <p className="tag mb-3">Why Choose Us</p>
            <h2 className="text-4xl font-bold text-text-primary">Why You'll Love Us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-8">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-5">
                  <Icon className="text-primary" size={22} />
                </div>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cakes */}
      {cakes.length > 0 && (
        <section className="section bg-cream">
          <div className="container-inner">
            <div className="text-center mb-12">
              <p className="tag mb-3">From Our Kitchen</p>
              <h2 className="text-4xl font-bold text-text-primary">Customer Favourites</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {cakes.map((cake) => (
                <div key={cake.id} className="card">
                  <div className="bg-primary/15 aspect-[4/3] flex items-center justify-center text-5xl">🎂</div>
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-lg text-text-primary mb-1">{cake.name}</h3>
                    <p className="text-text-secondary text-sm mb-3 line-clamp-2">{cake.description}</p>
                    <p className="text-gold font-semibold">Rs. {cake.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/menu" className="btn-outline">See Full Menu</Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="section bg-text-primary text-white">
        <div className="container-inner text-center">
          <p className="tag text-primary mb-4">Ready to Order?</p>
          <h2 className="text-4xl font-bold mb-4">Let's Make Something Beautiful</h2>
          <p className="text-text-muted max-w-md mx-auto mb-8 leading-relaxed">
            Tell us about your dream cake and we'll make it happen. Place your order at least 5 days in advance.
          </p>
          <Link href="/contact" className="btn-primary">Place Your Order</Link>
        </div>
      </section>
    </>
  )
}
