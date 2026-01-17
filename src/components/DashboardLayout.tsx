import Link from 'next/link'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const links = [
    { href: '/dashboard', label: 'Overview' },
    { href: '/dashboard/marketing', label: 'Marketing' },
    { href: '/dashboard/sales', label: 'Sales' },
    { href: '/dashboard/service', label: 'Service' },
    { href: '/dashboard/cms', label: 'CMS' },
    { href: '/dashboard/billing', label: 'Billing' },
  ]
  return (
    <div className="grid min-h-screen grid-cols-12">
      <aside className="col-span-3 border-r p-4 lg:col-span-2">
        <div className="mb-4 text-sm font-semibold">FCSDB Admin</div>
        <nav className="space-y-1 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-md px-3 py-2 hover:bg-muted">
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="col-span-9 p-6 lg:col-span-10">{children}</main>
    </div>
  )
}
