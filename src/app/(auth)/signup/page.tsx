"use client"
import { useState, FormEvent } from 'react'
import { signIn, getSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.error || 'Unable to create account')
      }
      const loginRes = await signIn('credentials', { redirect: false, email, password })
      if (!loginRes || loginRes.error) throw new Error('Auto sign-in failed')
      const session = await getSession()
      const role = (session as any)?.role
      if (role === 'admin') router.push('/dashboard')
      else router.push('/')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-white to-muted/40">
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="mb-6 text-center">
          <div className="text-2xl font-bold">Create your account</div>
          <div className="mt-1 text-sm text-muted-foreground">Start building with our market data APIs</div>
        </div>
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" minLength={6} className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="w-full rounded-md bg-primary px-4 py-2 text-white disabled:opacity-50">{loading ? 'Creating…' : 'Sign up'}</button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account? <Link href="/login" className="text-foreground underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
