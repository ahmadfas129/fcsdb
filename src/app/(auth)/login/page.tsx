"use client"
import { FormEvent, useState } from 'react'
import { signIn, getSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { redirect: false, email, password })
    if (!res || res.error) {
      setError('Invalid credentials')
      setLoading(false)
      return
    }
    const session = await getSession()
    const role = (session as any)?.role
    if (role === 'admin') router.push('/dashboard')
    else router.push('/')
    setLoading(false)
  }

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-white to-muted/40">
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="mb-6 text-center">
          <div className="text-2xl font-bold">Welcome back</div>
          <div className="mt-1 text-sm text-muted-foreground">Sign in to access your account</div>
        </div>
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="w-full rounded-md bg-primary px-4 py-2 text-white disabled:opacity-50">{loading ? 'Signing in…' : 'Sign in'}</button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Don&apos;t have an account? <Link href="/signup" className="text-foreground underline">Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  )}
