'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Order, OrderStatus } from '@/lib/types'

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'in_progress', 'ready', 'delivered', 'cancelled']

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-purple-100 text-purple-700',
  ready: 'bg-green-100 text-green-700',
  delivered: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
}

export default function OrdersTable({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders)
  const [filter, setFilter] = useState<string>('all')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  async function updateStatus(id: string, status: OrderStatus) {
    setUpdating(id)
    const supabase = createClient()
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    if (!error) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    }
    setUpdating(null)
  }

  return (
    <div className="card overflow-hidden">
      {/* Filter tabs */}
      <div className="flex gap-1 p-4 border-b border-cream overflow-x-auto">
        {['all', ...STATUSES].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-colors ${
              filter === s ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary hover:bg-cream'
            }`}
          >
            {s === 'all' ? 'All Orders' : s.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <p className="text-text-muted text-sm text-center py-12">No orders found.</p>
      ) : (
        <div className="divide-y divide-cream">
          {filtered.map(order => (
            <div key={order.id}>
              {/* Row */}
              <div
                className="flex items-center justify-between px-6 py-4 hover:bg-cream/50 cursor-pointer transition-colors"
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="font-medium text-text-primary text-sm">{order.customer_name}</p>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${STATUS_STYLES[order.status]}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-text-muted text-xs mt-0.5">
                    {order.cake_type} · {order.occasion} · Delivery: {order.delivery_date}
                  </p>
                </div>
                <div className="text-text-muted text-xs ml-4 shrink-0">
                  {new Date(order.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                </div>
              </div>

              {/* Expanded detail */}
              {expanded === order.id && (
                <div className="px-6 pb-6 bg-cream/30">
                  <div className="grid sm:grid-cols-2 gap-4 mb-4 pt-4 text-sm">
                    <div>
                      <p className="text-text-muted text-xs font-medium mb-0.5">Email</p>
                      <p className="text-text-primary">{order.email}</p>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-medium mb-0.5">Phone</p>
                      <p className="text-text-primary">{order.phone}</p>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-medium mb-0.5">Cake Type</p>
                      <p className="text-text-primary">{order.cake_type}</p>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-medium mb-0.5">Occasion</p>
                      <p className="text-text-primary">{order.occasion}</p>
                    </div>
                    {order.message && (
                      <div className="sm:col-span-2">
                        <p className="text-text-muted text-xs font-medium mb-0.5">Message</p>
                        <p className="text-text-primary leading-relaxed">{order.message}</p>
                      </div>
                    )}
                  </div>

                  {/* Status update */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="text-xs font-medium text-text-muted">Update status:</p>
                    {STATUSES.map(s => (
                      <button
                        key={s}
                        disabled={order.status === s || updating === order.id}
                        onClick={() => updateStatus(order.id, s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                          order.status === s
                            ? `${STATUS_STYLES[s]} cursor-default`
                            : 'bg-white border border-cream-dark text-text-secondary hover:border-primary hover:text-primary'
                        }`}
                      >
                        {s.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
