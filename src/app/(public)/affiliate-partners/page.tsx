import Link from 'next/link'

export default function AffiliatePartnersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold">Affiliate Partners</h1>
      <p className="mt-2 text-muted-foreground">Earn by recommending our market data APIs to your audience. Simple terms, transparent reporting.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-md border bg-white p-6">
          <h2 className="text-xl font-semibold">Why partner with us</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Competitive recurring commissions</li>
            <li>Real-time dashboard and tracking (coming soon)</li>
            <li>Global customer base (Forex, Crypto, Stocks)</li>
            <li>Developer-first APIs with fast onboarding</li>
          </ul>
        </div>
        <div className="rounded-md border bg-white p-6">
          <h2 className="text-xl font-semibold">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Sign up for a free account</li>
            <li>Get your referral link</li>
            <li>Share with your audience</li>
            <li>Earn commission on paid subscriptions</li>
          </ol>
        </div>
      </div>

      <div className="mt-10 flex gap-3">
        <Link href="/signup" className="rounded-md bg-primary px-4 py-2 text-white">Sign up free</Link>
        <Link href="/pricing" className="rounded-md border px-4 py-2">View pricing</Link>
      </div>
    </div>
  )
}
