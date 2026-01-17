import Link from 'next/link'

export default function BillingSuccess() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Payment successful</h1>
      <p className="mt-2 text-muted-foreground">Your subscription is active. You can now access the dashboard.</p>
      <div className="mt-6">
        <Link href="/dashboard" className="rounded-md bg-primary px-4 py-2 text-white">Go to dashboard</Link>
      </div>
    </div>
  )
}
