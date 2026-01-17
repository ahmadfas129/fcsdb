export default function FaqPage() {
  const faqs = [
    { q: 'What markets do you support?', a: 'Forex, Crypto, and Stocks with unified JSON and symbols.' },
    { q: 'Do you offer historical data?', a: 'Yes, OHLCV candles from minutes to daily with timezone support.' },
    { q: 'How do I authenticate?', a: 'Pass your API key in the access_key query parameter.' },
    { q: 'Can I change plans anytime?', a: 'Yes, you can upgrade or downgrade from the billing portal.' },
  ]
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">FAQ</h1>
      <div className="mt-6 divide-y rounded-xl border bg-white">
        {faqs.map((f, i) => (
          <div key={i} className="p-6">
            <div className="font-medium">{f.q}</div>
            <div className="mt-2 text-sm text-muted-foreground">{f.a}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
