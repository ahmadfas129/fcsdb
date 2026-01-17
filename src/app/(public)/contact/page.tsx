export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-muted-foreground">Have a question about pricing, coverage, or integration? Send us a message.</p>

      <form className="mt-8 grid gap-4 rounded-xl border bg-white p-6">
        <div className="grid gap-1">
          <label className="text-sm font-medium">Name</label>
          <input className="rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Email</label>
          <input type="email" className="rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" placeholder="you@example.com" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Subject</label>
          <input className="rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Coverage question" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Message</label>
          <textarea rows={5} className="rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us more about your use-case" />
        </div>
        <button type="button" className="mt-2 w-full rounded-md bg-primary px-4 py-2 text-white">Send message</button>
        <p className="text-xs text-muted-foreground">We typically respond within 1 business day.</p>
      </form>

      <div className="mt-8 text-sm text-muted-foreground">
        Or email us at <a className="text-foreground underline" href="mailto:support@example.com">support@example.com</a>
      </div>
    </div>
  )
}
