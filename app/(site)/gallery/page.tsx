import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Image from 'next/image'

async function getGalleryImages() {
  const supabase = createClient()
  const { data } = await supabase
    .from('gallery_images')
    .select('*')
    .order('created_at', { ascending: false })
  return data || []
}

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <>
      {/* Header */}
      <section className="section bg-cream pb-10">
        <div className="container-inner text-center">
          <p className="tag mb-3">Our Work</p>
          <h1 className="text-5xl font-bold text-text-primary mb-4">Gallery</h1>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            A glimpse into the cakes we've had the joy of creating. Every photo is a real cake, for a real celebration.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section bg-white pt-10">
        <div className="container-inner">
          {images.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">📸</div>
              <p className="text-text-muted mb-2">Gallery coming soon!</p>
              <p className="text-text-muted text-sm">Upload images via Supabase Storage and add rows to <code className="bg-cream-dark px-1 rounded text-xs">gallery_images</code>.</p>
            </div>
          ) : (
            <div className="columns-2 md:columns-3 gap-6 space-y-6">
              {images.map((img) => (
                <div key={img.id} className="break-inside-avoid card overflow-hidden group">
                  <div className="relative overflow-hidden">
                    <Image
                      src={img.image_url}
                      alt={img.caption || 'Cake by Himaya'}
                      width={600}
                      height={800}
                      className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {img.caption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-text-primary/70 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-sm font-medium">{img.caption}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-cream">
        <div className="container-inner text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-3">Want a cake like this?</h2>
          <p className="text-text-secondary mb-6">Tell us your idea and we'll bring it to life.</p>
          <Link href="/contact" className="btn-primary">Order Now</Link>
        </div>
      </section>
    </>
  )
}
