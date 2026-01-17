export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <div className="prose prose-zinc mt-6 max-w-none text-sm">
        <p>By accessing or using the service, you agree to be bound by these terms. If you disagree with any part of the terms, then you may not access the service.</p>
        <h3>Use of API</h3>
        <p>You agree not to misuse the API or attempt to access it using a method other than the interface and instructions we provide.</p>
        <h3>Data</h3>
        <p>Data is provided on a best-effort basis. Availability and coverage may vary and are subject to change.</p>
        <h3>Billing</h3>
        <p>Subscriptions renew automatically unless canceled. Taxes may apply based on your location.</p>
        <h3>Termination</h3>
        <p>We may suspend or terminate access if you violate these terms.</p>
      </div>
    </div>
  )
}
