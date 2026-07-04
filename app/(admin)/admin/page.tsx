import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { ShoppingBag, Clock, CheckCircle, TrendingUp } from 'lucide-react'

async function getStats() {
  const supabase = createClient()
  const { data: orders } = await supabase.from('orders').select('status, created_at')
  if (!orders) return { total: 0, pending: 0, confirmed: 0, delivered: 0 }
  return {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => ['confirmed', 'in_progress', 'ready'].includes(o.status)).length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  }
}

async function getRecentOrders() {
  const supabase = createClient()
  const { data } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)
  return data || []
}

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-purple-100 text-purple-700',
  ready: 'bg-green-100 text-green-700',
  delivered: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
}

export default async function AdminPage() {
  const [stats, recentOrders] = await Promise.all([getStats(), getRecentOrders()])

  const statCards = [
    { label: 'Total Orders', value: stats.total, icon: ShoppingBag, color: 'text-primary' },
    { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-yellow-500' },
    { label: 'In Progress', value: stats.confirmed, icon: TrendingUp, color: 'text-blue-500' },
    { label: 'Delivered', value: stats.delivered, icon: CheckCircle, color: 'text-green-500' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary text-sm mt-1">Welcome back, Himaya!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-text-muted text-xs font-medium uppercase tracking-wide">{label}</p>
              <Icon size={18} className={color} />
            </div>
            <p className="text-3xl font-bold text-text-primary">{value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-semibold text-lg text-text-primary">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-primary font-medium hover:underline">View all →</Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-text-muted text-sm text-center py-8">No orders yet. They'll appear here once customers start ordering.</p>
        ) : (
          <div className="space-y-3">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between py-3 border-b border-cream last:border-0">
                <div>
                  <p className="font-medium text-text-primary text-sm">{order.customer_name}</p>
                  <p className="text-text-muted text-xs">{order.cake_type} · {order.delivery_date}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-600'}`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
