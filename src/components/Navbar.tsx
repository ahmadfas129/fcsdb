"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LanguageSelector from './LanguageSelector'

export default function Navbar() {
  const pathname = usePathname()
  const links = [
    { href: '/', label: 'Home' },
    { href: '/converter', label: 'Converter' },
    { href: '/api-document', label: 'API Document' },
    { href: '/markets', label: 'Markets' },
    { href: '/forex-live', label: 'Forex Live' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/affiliate-partners', label: 'Affiliate Partners' },
    { href: '/contact', label: 'Contact' },
  ]
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="FCS API Logo" className="h-8 w-8" />
          <span className="text-lg font-semibold">FCS API</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname?.startsWith(l.href) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}>
              {l.label}
            </Link>
          ))}
          <LanguageSelector />
          <Link href="/login" className="rounded-md border px-3 py-1.5">Login</Link>
          <Link href="/signup" className="rounded-md bg-primary px-3 py-1.5 text-white">Sign Up</Link>
        </nav>
      </div>
    </header>
  )
}
