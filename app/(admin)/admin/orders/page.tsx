import { createClient } from '@/lib/supabase/server'
import OrdersTable from './OrdersTable'

async function getOrders() {
  const supabase = createClient()
  const { data } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
  return data || []
}

export default async function OrdersPage() {
  const orders = await getOrders()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Orders</h1>
        <p className="text-text-secondary text-sm mt-1">{orders.length} total orders</p>
      </div>
      <OrdersTable initialOrders={orders} />
    </div>
  )
}
