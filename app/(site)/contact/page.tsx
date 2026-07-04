'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, Send } from 'lucide-react'

const occasions = ['Birthday', 'Wedding', 'Anniversary', 'Baby Shower', 'Graduation', 'Corporate', 'Other']
const cakeTypes = [
  'Classic Vanilla Dream',
  'Rich Chocolate Fudge',
  'Red Velvet Romance',
  'Lemon Blueberry Bliss',
  'Salted Caramel Delight',
  'Rose Pistachio Elegance',
  'Custom / Tell me in the message',
]

export default function ContactPage() {
  const searchParams = useSearchParams()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    customer_name: '',
    email: '',
    phone: '',
    cake_type: '',
    occasion: '',
    delivery_date: '',
    message: '',
  })

  useEffect(() => {
    const cake = searchParams.get('cake')
    if (cake) setForm(f => ({ ...f, cake_type: cake }))
  }, [searchParams])

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error: err } = await supabase.from('orders').insert([{ ...form, status: 'pending' }])

    if (err) {
      setError('Something went wrong. Please try again or contact us directly.')
      setLoading(false)
      return
    }

    setSubmitted(true)
    setLoading(false)
  }

  if (submitted) {
    return (
      <section className="section bg-cream min-h-[70vh] flex items-center">
        <div className="container-inner text-center max-w-md mx-auto">
          <CheckCircle className="text-primary mx-auto mb-5" size={56} />
          <h2 className="text-3xl font-bold text-text-primary mb-3">Order Received!</h2>
          <p className="text-text-secondary leading-relaxed mb-2">
            Thank you, <strong>{form.customer_name}</strong>! Himaya will be in touch within 24 hours to confirm your order.
          </p>
          <p className="text-text-muted text-sm">Check your inbox at <strong>{form.email}</strong>.</p>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Header */}
      <section className="section bg-cream pb-10">
        <div className="container-inner text-center">
          <p className="tag mb-3">Get in Touch</p>
          <h1 className="text-5xl font-bold text-text-primary mb-4">Order Your Cake</h1>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            Fill in the form below and Himaya will get back to you within 24 hours to discuss your order.
            Please order at least <strong>5 days in advance</strong>.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="section bg-white pt-10">
        <div className="container-inner max-w-2xl">
          <form onSubmit={handleSubmit} className="card p-8 md:p-10 space-y-6">
            {/* Name + Email */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Your Name *</label>
                <input required className="input-field" placeholder="Sithara Perera"
                  value={form.customer_name} onChange={e => set('customer_name', e.target.value)} />
              </div>
              <div>
                <label className="label">Email Address *</label>
                <input required type="email" className="input-field" placeholder="you@example.com"
                  value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="label">Phone Number *</label>
              <input required className="input-field" placeholder="+94 77 000 0000"
                value={form.phone} onChange={e => set('phone', e.target.value)} />
            </div>

            {/* Cake type + Occasion */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Cake Type *</label>
                <select required className="input-field"
                  value={form.cake_type} onChange={e => set('cake_type', e.target.value)}>
                  <option value="">Select a cake</option>
                  {cakeTypes.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Occasion *</label>
                <select required className="input-field"
                  value={form.occasion} onChange={e => set('occasion', e.target.value)}>
                  <option value="">Select occasion</option>
                  {occasions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>

            {/* Delivery date */}
            <div>
              <label className="label">Delivery Date *</label>
              <input required type="date" className="input-field"
                min={new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0]}
                value={form.delivery_date} onChange={e => set('delivery_date', e.target.value)} />
              <p className="text-xs text-text-muted mt-1">Minimum 5 days notice required.</p>
            </div>

            {/* Message */}
            <div>
              <label className="label">Additional Details</label>
              <textarea rows={4} className="input-field resize-none"
                placeholder="Any special design ideas, dietary requirements, flavours, or anything else we should know..."
                value={form.message} onChange={e => set('message', e.target.value)} />
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3">{error}</p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 text-base gap-2 disabled:opacity-60">
              <Send size={16} />
              {loading ? 'Sending your order...' : 'Place My Order'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
