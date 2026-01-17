"use client"
import { useMemo, useState } from 'react'

const CURRENCIES = [
  'USD','EUR','GBP','JPY','AUD','CAD','CHF','CNY','INR','PKR','AED','TRY','RUB','BRL','ZAR','SEK','NOK','DKK','PLN','NZD'
]

// Static demo rates relative to USD for UI demonstration only
const USD_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 146,
  AUD: 1.49,
  CAD: 1.34,
  CHF: 0.86,
  CNY: 7.18,
  INR: 83.2,
  PKR: 279,
  AED: 3.67,
  TRY: 29.9,
  RUB: 89.4,
  BRL: 4.92,
  ZAR: 18.4,
  SEK: 10.3,
  NOK: 10.8,
  DKK: 6.86,
  PLN: 3.98,
  NZD: 1.62,
}

export default function ConverterPage() {
  const [amount, setAmount] = useState(1)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')

  const rate = useMemo(() => {
    const usdPerFrom = 1 / (USD_RATES[from] ?? 1)
    const toPerUsd = USD_RATES[to] ?? 1
    return usdPerFrom * toPerUsd
  }, [from, to])

  const result = useMemo(() => (amount || 0) * rate, [amount, rate])

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Converter</h1>
      <p className="mt-2 text-muted-foreground">Convert between currencies using demo rates for UI preview.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm">Amount</label>
          <input
            className="mt-1 w-full rounded-md border px-3 py-2"
            type="number"
            min={0}
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label className="text-sm">From</label>
          <select className="mt-1 w-full rounded-md border px-3 py-2" value={from} onChange={(e) => setFrom(e.target.value)}>
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm">To</label>
          <select className="mt-1 w-full rounded-md border px-3 py-2" value={to} onChange={(e) => setTo(e.target.value)}>
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 rounded-md border bg-white p-6">
        <div className="text-sm text-muted-foreground">Rate</div>
        <div className="text-xl font-semibold">1 {from} = {rate.toFixed(4)} {to}</div>
        <div className="mt-4 text-2xl">{amount} {from} = <span className="font-semibold">{result.toFixed(4)} {to}</span></div>
      </div>
    </div>
  )
}
