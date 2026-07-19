'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { MenuItem } from '@/lib/types'
import { Plus, Pencil, Trash2, X, Check, ToggleLeft, ToggleRight } from 'lucide-react'

const EMPTY_FORM = {
    name: '',
    description: '',
    price: '',
    category: 'cake',
    available: true,
}

type FormState = typeof EMPTY_FORM

export default function MenuManager({ initialItems }: { initialItems: MenuItem[] }) {
    const [items, setItems] = useState(initialItems)
    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState<MenuItem | null>(null)
    const [form, setForm] = useState<FormState>(EMPTY_FORM)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [deletingId, setDeletingId] = useState<string | null>(null)

    const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }))

    function openAdd() {
        setEditing(null)
        setForm(EMPTY_FORM)
        setError('')
        setShowForm(true)
    }

    function openEdit(item: MenuItem) {
        setEditing(item)
        setForm({
            name: item.name,
            description: item.description || '',
            price: String(item.price),
            category: item.category,
            available: item.available,
        })
        setError('')
        setShowForm(true)
    }

    function closeForm() {
        setShowForm(false)
        setEditing(null)
        setForm(EMPTY_FORM)
        setError('')
    }

    async function handleSave() {
        if (!form.name.trim() || !form.price) {
            setError('Name and price are required.')
            return
        }
        setLoading(true)
        setError('')

        const supabase = createClient()
        const payload = {
            name: form.name.trim(),
            description: form.description.trim(),
            price: parseFloat(form.price),
            category: form.category,
            available: form.available,
        }

        if (editing) {
            // Update
            const { data, error: err } = await supabase
                .from('menu_items')
                .update(payload)
                .eq('id', editing.id)
                .select()
                .single()

            if (err) { setError(err.message); setLoading(false); return }
            setItems(prev => prev.map(i => i.id === editing.id ? data : i))
        } else {
            // Insert
            const { data, error: err } = await supabase
                .from('menu_items')
                .insert([payload])
                .select()
                .single()

            if (err) { setError(err.message); setLoading(false); return }
            setItems(prev => [...prev, data])
        }

        setLoading(false)
        closeForm()
    }

    async function handleDelete(id: string) {
        if (!confirm('Delete this cake from the menu?')) return
        setDeletingId(id)
        const supabase = createClient()
        const { error: err } = await supabase.from('menu_items').delete().eq('id', id)
        if (!err) setItems(prev => prev.filter(i => i.id !== id))
        setDeletingId(null)
    }

    async function toggleAvailability(item: MenuItem) {
        const supabase = createClient()
        const { data, error: err } = await supabase
            .from('menu_items')
            .update({ available: !item.available })
            .eq('id', item.id)
            .select()
            .single()
        if (!err) setItems(prev => prev.map(i => i.id === item.id ? data : i))
    }

    return (
        <div>
            {/* Add button */}
            <div className="flex justify-end mb-6">
                <button onClick={openAdd} className="btn-primary gap-2">
                    <Plus size={16} /> Add Cake
                </button>
            </div>

            {/* Form modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-card-hover w-full max-w-lg p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display font-bold text-xl text-text-primary">
                                {editing ? 'Edit Cake' : 'Add New Cake'}
                            </h2>
                            <button onClick={closeForm} className="text-text-muted hover:text-text-primary transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="label">Cake Name *</label>
                                <input className="input-field" placeholder="Classic Vanilla Dream"
                                    value={form.name} onChange={e => set('name', e.target.value)} />
                            </div>

                            <div>
                                <label className="label">Description</label>
                                <textarea rows={3} className="input-field resize-none"
                                    placeholder="Describe the flavours, layers, and what makes it special..."
                                    value={form.description} onChange={e => set('description', e.target.value)} />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="label">Price (Rs.) *</label>
                                    <input type="number" min="0" className="input-field" placeholder="3500"
                                        value={form.price} onChange={e => set('price', e.target.value)} />
                                </div>
                                <div>
                                    <label className="label">Category</label>
                                    <select className="input-field" value={form.category} onChange={e => set('category', e.target.value)}>
                                        <option value="cake">Cake</option>
                                        <option value="cupcake">Cupcake</option>
                                        <option value="custom">Custom</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => set('available', !form.available)}
                                    className={`transition-colors ${form.available ? 'text-green-500' : 'text-text-muted'}`}
                                >
                                    {form.available ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
                                </button>
                                <span className="text-sm text-text-secondary">
                                    {form.available ? 'Available on menu' : 'Hidden from menu'}
                                </span>
                            </div>

                            {error && (
                                <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3">{error}</p>
                            )}

                            <div className="flex gap-3 pt-2">
                                <button onClick={closeForm} className="btn-ghost flex-1 justify-center">
                                    Cancel
                                </button>
                                <button onClick={handleSave} disabled={loading} className="btn-primary flex-1 justify-center gap-2 disabled:opacity-60">
                                    <Check size={15} />
                                    {loading ? 'Saving...' : editing ? 'Save Changes' : 'Add to Menu'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Menu items list */}
            {items.length === 0 ? (
                <div className="card p-12 text-center">
                    <div className="text-5xl mb-4">🎂</div>
                    <p className="text-text-muted mb-4">No menu items yet.</p>
                    <button onClick={openAdd} className="btn-primary gap-2">
                        <Plus size={16} /> Add Your First Cake
                    </button>
                </div>
            ) : (
                <div className="card overflow-hidden">
                    <div className="divide-y divide-cream">
                        {items.map(item => (
                            <div key={item.id} className="flex items-center gap-4 px-6 py-4 hover:bg-cream/40 transition-colors">
                                {/* Availability toggle */}
                                <button
                                    onClick={() => toggleAvailability(item)}
                                    title={item.available ? 'Click to hide' : 'Click to show'}
                                    className={`shrink-0 transition-colors ${item.available ? 'text-green-500 hover:text-green-600' : 'text-text-muted hover:text-text-secondary'}`}
                                >
                                    {item.available ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                                </button>

                                {/* Details */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <p className="font-medium text-text-primary text-sm">{item.name}</p>
                                        {!item.available && (
                                            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Hidden</span>
                                        )}
                                        <span className="text-xs bg-cream text-text-muted px-2 py-0.5 rounded-full capitalize">{item.category}</span>
                                    </div>
                                    {item.description && (
                                        <p className="text-text-muted text-xs mt-0.5 line-clamp-1">{item.description}</p>
                                    )}
                                </div>

                                {/* Price */}
                                <p className="text-gold font-semibold text-sm shrink-0">
                                    Rs. {Number(item.price).toLocaleString()}
                                </p>

                                {/* Actions */}
                                <div className="flex items-center gap-1 shrink-0">
                                    <button
                                        onClick={() => openEdit(item)}
                                        className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                        title="Edit"
                                    >
                                        <Pencil size={15} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        disabled={deletingId === item.id}
                                        className="p-2 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-40"
                                        title="Delete"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
