import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'

export const runtime = 'nodejs'

const handler = NextAuth({
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
  },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials) => {
        const adminEmail = process.env.ADMIN_EMAIL
        const adminPassword = process.env.ADMIN_PASSWORD
        if (credentials?.email === adminEmail && credentials?.password === adminPassword) {
          return { id: '1', name: 'Admin', email: adminEmail as string, role: 'admin' as const }
        }
        if (!credentials?.email || !credentials?.password) return null
        const { getDataSource } = await import('@/components/database/sqlite.config')
        const { UserEntity } = await import('@/components/database/entities/User')
        const ds = await getDataSource()
        const repo = ds.getRepository(UserEntity)
        const user = await repo.findOne({ where: { email: credentials.email } })
        if (!user?.passwordHash) return null
        const ok = await bcrypt.compare(credentials.password, user.passwordHash)
        if (!ok) return null
        return { id: user.id, name: user.name ?? user.email, email: user.email, role: user.role as any }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as any).role ?? 'user'
      return token
    },
    async session({ session, token }) {
      ;(session as any).role = (token as any).role
      return session
    },
  },
})

export { handler as GET, handler as POST }
