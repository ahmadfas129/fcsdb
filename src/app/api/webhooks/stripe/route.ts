import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getDataSource } from '@/components/database/sqlite.config'
import { SubscriptionEntity } from '@/components/database/entities/Subscription'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature') as string | null
  if (!sig) return NextResponse.json({ error: 'Missing signature' }, { status: 400 })

  let event
  try {
    const body = await req.text()
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET as string)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any
        const subscriptionId: string | null = session.subscription ?? null
        const customerId: string | null = session.customer ?? null
        if (subscriptionId) {
          const sub = await stripe.subscriptions.retrieve(subscriptionId)
          const ds = await getDataSource()
          const repo = ds.getRepository(SubscriptionEntity)
          let entity = await repo.findOne({ where: { stripeSubscriptionId: subscriptionId } })
          if (!entity) entity = new SubscriptionEntity()
          entity.stripeSubscriptionId = subscriptionId
          entity.stripeCustomerId = customerId ?? undefined
          entity.status = sub.status
          entity.currentPeriodEnd = sub.current_period_end ? new Date(sub.current_period_end * 1000) : undefined
          entity.plan = sub.items?.data?.[0]?.price?.nickname ?? sub.items?.data?.[0]?.price?.id ?? undefined
          await repo.save(entity)
        }
        break
      }
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subObj = event.data.object as any
        const subscriptionId: string = subObj.id
        const ds = await getDataSource()
        const repo = ds.getRepository(SubscriptionEntity)
        let entity = await repo.findOne({ where: { stripeSubscriptionId: subscriptionId } })
        if (!entity) entity = new SubscriptionEntity()
        entity.stripeSubscriptionId = subscriptionId
        entity.stripeCustomerId = subObj.customer ?? undefined
        entity.status = subObj.status
        entity.currentPeriodEnd = subObj.current_period_end ? new Date(subObj.current_period_end * 1000) : undefined
        entity.plan = subObj.items?.data?.[0]?.price?.nickname ?? subObj.items?.data?.[0]?.price?.id ?? undefined
        await repo.save(entity)
        break
      }
      default:
        break
    }
    return NextResponse.json({ received: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
