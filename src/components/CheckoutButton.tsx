"use client"
import { useState } from 'react'

export default function CheckoutButton({ plan }: { plan: 'starter' | 'professional' | 'enterprise' }) {
  const [loading, setLoading] = useState(false)
  const onCheckout = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })
      if (!res.ok) throw new Error('Failed to create checkout session')
      const data = await res.json()
      if (data?.url) window.location.href = data.url
    } catch (e) {
      alert('Unable to start checkout. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button onClick={onCheckout} disabled={loading} className="w-full rounded-md bg-primary px-4 py-2 text-white disabled:opacity-50">
      {loading ? 'Redirecting…' : 'Get Started'}
    </button>
  )
}
