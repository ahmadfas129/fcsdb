import PricingCards from '@/components/PricingCards'

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold">Simple, transparent pricing</h2>
      <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">Choose the plan that fits your team. Upgrade or downgrade anytime.</p>
      <div className="mt-10">
        <PricingCards />
      </div>
    </div>
  )
}
