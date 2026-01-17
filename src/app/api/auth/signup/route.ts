import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { getDataSource } from '@/components/database/sqlite.config'
import { UserEntity } from '@/components/database/entities/User'

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json()
    if (!email || !password) return NextResponse.json({ error: 'Email and password required' }, { status: 400 })

    const ds = await getDataSource()
    const repo = ds.getRepository(UserEntity)

    const existing = await repo.findOne({ where: { email } })
    if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 })

    const hash = await bcrypt.hash(password, 10)
    const user = repo.create({ name, email, passwordHash: hash, role: 'user' })
    await repo.save(user)

    return NextResponse.json({ id: user.id, email: user.email })
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Unable to sign up' }, { status: 500 })
  }
}
