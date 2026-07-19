import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, LogOut, ShoppingBag, UtensilsCrossed } from 'lucide-react'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // If not logged in and not on login page, redirect
  // (login page handles its own layout separately)
  if (!user) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar */}
      <aside className="w-60 bg-text-primary text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <p className="font-display font-bold text-base leading-tight">The Cake Corner</p>
          <p className="text-text-muted text-xs mt-0.5">Admin Dashboard</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors">
            <LayoutDashboard size={16} />
            Overview
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors">
            <ShoppingBag size={16} />
            Orders
          </Link>
          <Link href="/admin/menu" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors">
            <UtensilsCrossed size={16} />
            Menu
          </Link>
        </nav>

        <form action="/api/auth/signout" method="POST" className="p-4 border-t border-white/10">
          <button type="submit" className="flex items-center gap-3 px-4 py-2.5 w-full rounded-xl text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors">
            <LogOut size={16} />
            Sign Out
          </button>
        </form>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
