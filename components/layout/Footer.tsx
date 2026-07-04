import Link from 'next/link'
import { Instagram, Facebook, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white">
      <div className="container-inner px-6 md:px-16 lg:px-24 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <p className="font-display font-bold text-xl mb-2">The Cake Corner by Himaya</p>
            <p className="text-text-muted text-sm leading-relaxed">
              Baked with love, delivered with care. Every cake tells a story, let us tell yours.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2">
            <p className="tag text-text-muted mb-1">Pages</p>
            {[['/', 'Home'], ['/menu', 'Menu'], ['/about', 'About'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([href, label]) => (
              <Link key={href} href={href} className="text-sm text-text-muted hover:text-white transition-colors">
                {label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div>
            <p className="tag text-text-muted mb-3">Follow Us</p>
            <div className="flex gap-4">
              {/* <a href="#" aria-label="Instagram" className="text-text-muted hover:text-primary transition-colors">
                <Instagram size={20} />
              </a> */}
              <a href="https://www.facebook.com/share/1cLxcf6UBe/" aria-label="Facebook" className="text-text-muted hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://wa.me/message/3TZUT7Q6Z476O1" aria-label="WhatsApp" className="text-text-muted hover:text-primary transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-text-muted">
          © {new Date().getFullYear()} The Cake Corner by Himaya. All rights reserved.
        </div>
        <p className="text-center text-[10px] text-text-muted mt-2">Developed by <a href="https://ravindu-ish.vercel.app/" target='_blank' className="underline">Ravindu Umayanga</a></p>
      </div>
    </footer>
  )
}
