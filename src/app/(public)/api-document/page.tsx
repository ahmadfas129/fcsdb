export default function ApiDocumentPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold">API Documentation</h1>
      <p className="mt-2 text-muted-foreground">Simple REST API delivering Forex, Crypto, and Stocks data with JSON responses.</p>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="text-xl font-semibold">Authentication</h2>
          <p className="mt-2 text-sm text-muted-foreground">Pass your API key in the access_key query parameter.</p>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`GET https://api.example.com/forex/list?access_key=YOUR_KEY`}</pre>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Latest Prices</h2>
          <p className="mt-2 text-sm text-muted-foreground">Return all supported symbols and latest quotes.</p>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`GET https://api.example.com/forex/latest?symbols=EUR/USD,GBP/USD&access_key=YOUR_KEY`}</pre>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`{
  "status": true,
  "code": 200,
  "msg": "Successfully",
  "response": [
    { "s": "EUR/USD", "o": 1.14896, "h": 1.05065, "l": 1.13410, "c": 1.10492 },
    { "s": "GBP/USD", "o": 1.2746, "h": 1.2810, "l": 1.2703, "c": 1.2790 }
  ]
}`}</pre>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Historical Candles</h2>
          <p className="mt-2 text-sm text-muted-foreground">Query OHLCV candles by period.</p>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`GET https://api.example.com/forex/history?symbol=EUR/USD&period=1h&access_key=YOUR_KEY`}</pre>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`{
  "status": true,
  "code": 200,
  "response": {
    "1679050800": { "o": 1.06335, "h": 1.0640, "l": 1.0616, "c": 1.0630, "v": 1, "t": 1679050800 }
  }
}`}</pre>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Errors</h2>
          <pre className="mt-4 overflow-auto rounded-md bg-zinc-950 p-4 text-xs text-zinc-100">{`{
  "status": false,
  "code": 401,
  "msg": "Invalid API key"
}`}</pre>
        </section>
      </div>
    </div>
  )
}
