import CheckoutButton from './CheckoutButton'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 19,
    features: ['Basic CRM', '1 pipeline', 'Email support'],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 49,
    features: ['Full CRM', 'Automation', 'Analytics', 'Priority support'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    features: ['Unlimited users', 'Advanced automation', 'Dedicated support'],
  },
] as const

export default function PricingCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((p) => (
        <div key={p.id} className="flex flex-col rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold">{p.name}</h3>
          <div className="mt-3 text-4xl font-bold">${p.price}<span className="text-base font-medium text-muted-foreground">/mo</span></div>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {p.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <div className="mt-6">
            <CheckoutButton plan={p.id as typeof plans[number]['id']} />
          </div>
        </div>
      ))}
    </div>
  )
}
