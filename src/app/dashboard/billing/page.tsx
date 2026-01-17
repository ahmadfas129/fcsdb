export default function BillingPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Billing</h1>
      <p className="mt-2 text-muted-foreground">Manage your subscription and invoices.</p>
      <div className="mt-6 rounded-md border bg-white p-6">
        <p className="text-sm text-muted-foreground">This section will display plan details and payment history after webhook sync.</p>
      </div>
    </div>
  )
}
