"use client"
import { useEffect, useMemo, useRef, useState } from 'react'

const PAIRS = [
  'EUR/USD','GBP/USD','USD/JPY','USD/CHF','AUD/USD','USD/CAD','NZD/USD','EUR/GBP','EUR/JPY','GBP/JPY',
]

function randomWalk(prev: number) {
  const change = (Math.random() - 0.5) * 0.002 // +/- 0.1%
  return Math.max(0.0001, prev + change)
}

export default function ForexLivePage() {
  const [prices, setPrices] = useState<Record<string, number>>({
    'EUR/USD': 1.1049,
    'GBP/USD': 1.2790,
    'USD/JPY': 146.12,
    'USD/CHF': 0.8655,
    'AUD/USD': 0.6701,
    'USD/CAD': 1.3432,
    'NZD/USD': 0.6155,
    'EUR/GBP': 0.8635,
    'EUR/JPY': 161.52,
    'GBP/JPY': 186.42,
  })

  const timer = useRef<any>(null)
  useEffect(() => {
    timer.current = setInterval(() => {
      setPrices((p) => {
        const next: Record<string, number> = { ...p }
        for (const k of Object.keys(next)) next[k] = randomWalk(next[k])
        return next
      })
    }, 1500)
    return () => clearInterval(timer.current)
  }, [])

  const rows = useMemo(() => Object.entries(prices), [prices])

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Forex Live</h1>
      <p className="mt-2 text-muted-foreground">Realtime demo quotes (random walk) for major currency pairs. For production, plug into your data provider.</p>

      <div className="mt-8 overflow-hidden rounded-md border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-2 text-left">Symbol</th>
              <th className="px-4 py-2 text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([s, v]) => (
              <tr key={s} className="border-t">
                <td className="px-4 py-2 font-medium">{s}</td>
                <td className="px-4 py-2 text-right tabular-nums">{s.includes('/JPY') ? v.toFixed(2) : v.toFixed(5)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
