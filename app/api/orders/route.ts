import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendCustomerConfirmation, sendAdminNotification } from '@/lib/email'

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()

        // Validate required fields
        const required = ['customer_name', 'email', 'phone', 'cake_type', 'occasion', 'delivery_date']
        for (const field of required) {
            if (!body[field]) {
                return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 })
            }
        }

        // Insert order into Supabase
        const supabase = createClient()
        const { data: order, error: dbError } = await supabase
            .from('orders')
            .insert([{ ...body, status: 'pending' }])
            .select()
            .single()

        if (dbError) {
            console.error('Supabase insert error:', dbError)
            return NextResponse.json({ error: 'Failed to save order.' }, { status: 500 })
        }

        // Send emails (non-blocking — don't fail the order if email fails)
        try {
            await Promise.all([
                sendCustomerConfirmation(order),
                sendAdminNotification(order),
            ])
        } catch (emailError) {
            console.error('Email send error (order still saved):', emailError)
        }

        return NextResponse.json({ success: true, orderId: order.id })
    } catch (err) {
        console.error('Order API error:', err)
        return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
    }
}
