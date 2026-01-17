import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div>
      <section className="relative border-b">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Foreign Exchange, Crypto & Stocks API</h1>
              <p className="mt-4 text-muted-foreground">Fast, reliable market data with simple JSON responses. Live quotes, historical candles, and tools for developers.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/pricing" className="rounded-md bg-primary px-4 py-2 text-white">Pricing</Link>
                <Link href="/api-document" className="rounded-md border px-4 py-2">API Docs</Link>
                <Link href="/signup" className="rounded-md border px-4 py-2">Sign Up Free</Link>
              </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <pre className="max-h-80 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">
{`{
  "status": true,
  "code": 200,
  "msg": "OK",
  "response": [{ "id": 1, "o": 1.14896, "h": 1.05065, "l": 1.13410, "c": 1.10492, "s": "EUR/USD" }] 
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">Seamless and Fast Market Data</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">Trade smarter with live Forex, Crypto and Stocks APIs. Built for performance with developer-first ergonomics.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {[
            'https://images.unsplash.com/photo-1556157382-97eda2d62296',
            'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
            'https://images.unsplash.com/photo-1553729459-efe14ef6055d',
            'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e',
            'https://images.unsplash.com/photo-1454165205744-3b78555e5572',
            'https://images.unsplash.com/photo-1520975916090-3105956dac38',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
            'https://images.unsplash.com/photo-1504805572947-34fad45aed93',
            'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
            'https://images.unsplash.com/photo-1483721310020-03333e577078',
            'https://images.unsplash.com/photo-1518779578993-ec3579fee39f',
            'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
            'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
            'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d',
            'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7',
            'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
            'https://images.unsplash.com/photo-1504805572947-34fad45aed93',
            'https://images.unsplash.com/photo-1553729459-efe14ef6055d',
            'https://images.unsplash.com/photo-1454165205744-3b78555e5572',
            'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
            'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e',
          ].map((src, i) => (
            <div key={i} className="relative aspect-video overflow-hidden rounded-md border">
              <Image src={src} alt={`gallery-${i}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
