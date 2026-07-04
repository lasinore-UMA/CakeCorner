import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

async function getMenuItems() {
  const supabase = createClient()
  const { data } = await supabase
    .from('menu_items')
    .select('*')
    .eq('available', true)
    .order('price')
  return data || []
}

export default async function MenuPage() {
  const cakes = await getMenuItems()

  return (
    <>
      {/* Header */}
      <section className="section bg-cream pb-10">
        <div className="container-inner text-center">
          <p className="tag mb-3">Our Menu</p>
          <h1 className="text-5xl font-bold text-text-primary mb-4">Our Cakes</h1>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            Every cake is handcrafted to order. Prices are for a 1kg standard 8-inch round, reach out for custom sizes.
          </p>
        </div>
      </section>

      {/* Cake Grid */}
      <section className="section bg-white pt-10">
        <div className="container-inner">
          {cakes.length === 0 ? (
            <div className="text-center py-20 text-text-muted">
              <div className="text-5xl mb-4">🎂</div>
              <p>Menu items are being added. Check back soon!</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {cakes.map((cake) => (
                <div key={cake.id} className="card group">
                  <div className="bg-primary/15 aspect-[4/3] flex items-center justify-center text-5xl group-hover:bg-primary/25 transition-colors">
                    🎂
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-lg text-text-primary mb-2">{cake.name}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">{cake.description}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-gold font-semibold text-lg">Rs. {cake.price.toLocaleString()}</p>
                      <Link
                        href={`/contact?cake=${encodeURIComponent(cake.name)}`}
                        className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                      >
                        Order this →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Custom order note */}
      <section className="section bg-cream-dark">
        <div className="container-inner text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-3">Don't see what you're after?</h2>
          <p className="text-text-secondary mb-6 max-w-sm mx-auto">
            We love a challenge. Reach out and tell us your idea — if we can dream it, we can bake it.
          </p>
          <Link href="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>
    </>
  )
}
