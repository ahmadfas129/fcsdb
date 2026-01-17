import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(req: Request) {
  try {
    const { plan } = await req.json()
    const plans: Record<string, { amount: number; name: string }> = {
      starter: { amount: 1900, name: 'Starter' },
      professional: { amount: 4900, name: 'Professional' },
      enterprise: { amount: 9900, name: 'Enterprise' },
    }

    const selected = plans[plan]
    if (!selected) return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })

    const origin = new URL(req.url).origin
    const success = `${origin}/billing/success`
    const cancel = `${origin}/billing/cancel`

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      success_url: success,
      cancel_url: cancel,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            recurring: { interval: 'month' },
            product_data: { name: `${selected.name} Plan` },
            unit_amount: selected.amount,
          },
          quantity: 1,
        },
      ],
      allow_promotion_codes: true,
    })

    return NextResponse.json({ id: session.id, url: session.url })
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Unable to create session' }, { status: 500 })
  }
}
