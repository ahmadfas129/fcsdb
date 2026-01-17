import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm'

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ unique: true })
  email!: string

  @Column({ nullable: true })
  name?: string

  @Column({ nullable: true })
  passwordHash?: string

  @Column({ default: 'user' })
  role!: 'user' | 'admin'

  @CreateDateColumn()
  createdAt!: Date
}
