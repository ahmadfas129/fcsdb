import Image from 'next/image'
import Link from 'next/link'

export default function MarketsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Markets</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Access real-time and historical data across Forex, Crypto, and Stocks with unified JSON responses and consistent symbols.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/api-document" className="rounded-md border px-4 py-2">API Docs</Link>
          <Link href="/pricing" className="rounded-md bg-primary px-4 py-2 text-white">View Pricing</Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="relative h-40 w-full">
            <Image src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e" alt="Forex" fill className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold">Forex</h2>
            <p className="mt-2 text-sm text-muted-foreground">Major, minor, and exotic pairs with tick-level updates and OHLCV candles.</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Latest quotes for 1,000+ pairs</li>
              <li>Historical by 1m, 5m, 15m, 1h, 4h, 1d</li>
              <li>Symbol normalization (e.g. EUR/USD)</li>
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="relative h-40 w-full">
            <Image src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d" alt="Crypto" fill className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold">Crypto</h2>
            <p className="mt-2 text-sm text-muted-foreground">Spot, perpetuals coverage from major exchanges with unified symbols.</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Top and long-tail assets</li>
              <li>Aggregated or exchange-specific</li>
              <li>OHLCV with volume</li>
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="relative h-40 w-full">
            <Image src="https://images.unsplash.com/photo-1553729459-efe14ef6055d" alt="Stocks" fill className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold">Stocks</h2>
            <p className="mt-2 text-sm text-muted-foreground">US and global equities with end-of-day and intraday candles.</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Symbols and metadata</li>
              <li>Corporate actions normalized</li>
              <li>Historical depth for backtesting</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-6">
          <h3 className="text-lg font-semibold">Symbol coverage</h3>
          <p className="mt-2 text-sm text-muted-foreground">Query supported symbols per market and filter by exchange, base/quote, or country.</p>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`GET /api/forex/list?access_key=YOUR_KEY`}</pre>
        </div>
        <div className="rounded-xl border bg-white p-6">
          <h3 className="text-lg font-semibold">Historical depth</h3>
          <p className="mt-2 text-sm text-muted-foreground">Candles available from minutes to daily with adjustable timezones.</p>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`GET /api/forex/history?symbol=EUR/USD&period=1h&access_key=YOUR_KEY`}</pre>
        </div>
      </div>
    </div>
  )
}
