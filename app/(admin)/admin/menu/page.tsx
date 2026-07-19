import { createClient } from '@/lib/supabase/server'
import MenuManager from './MenuManager'

async function getMenuItems() {
    const supabase = createClient()
    const { data } = await supabase
        .from('menu_items')
        .select('*')
        .order('created_at', { ascending: true })
    return data || []
}

export default async function AdminMenuPage() {
    const items = await getMenuItems()
    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-text-primary">Menu Management</h1>
                <p className="text-text-secondary text-sm mt-1">Add, edit and remove cakes from your menu.</p>
            </div>
            <MenuManager initialItems={items} />
        </div>
    )
}
