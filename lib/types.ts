export type OrderStatus = 'pending' | 'confirmed' | 'in_progress' | 'ready' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  created_at: string
  customer_name: string
  phone: string
  email: string
  cake_type: string
  occasion: string
  delivery_date: string
  message: string
  status: OrderStatus
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image_url: string | null
  available: boolean
}

export interface GalleryImage {
  id: string
  image_url: string
  caption: string | null
  created_at: string
}
