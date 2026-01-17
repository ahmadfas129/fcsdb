import Link from 'next/link'

export default function BillingCancel() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Checkout canceled</h1>
      <p className="mt-2 text-muted-foreground">No worries. You can pick a plan anytime.</p>
      <div className="mt-6">
        <Link href="/pricing" className="rounded-md border px-4 py-2">Back to pricing</Link>
      </div>
    </div>
  )
}
