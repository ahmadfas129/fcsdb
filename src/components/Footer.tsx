import Link from 'next/link'
export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <div className="text-sm font-semibold">Product</div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/api-document" className="hover:text-foreground">API Docs</Link>
              <Link href="/pricing" className="hover:text-foreground">Pricing</Link>
              <Link href="/markets" className="hover:text-foreground">Markets</Link>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold">Company</div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/about" className="hover:text-foreground">About</Link>
              <Link href="/contact" className="hover:text-foreground">Contact</Link>
              <Link href="/affiliate-partners" className="hover:text-foreground">Affiliate</Link>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold">Legal</div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/terms" className="hover:text-foreground">Terms</Link>
              <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link href="/faq" className="hover:text-foreground">FAQ</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} FCSDB. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
