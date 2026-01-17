import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm'

@Entity({ name: 'events' })
export class EventEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column()
  type!: string

  @Column({ nullable: true })
  userId?: string

  @Column({ type: 'text', nullable: true })
  payload?: string

  @CreateDateColumn()
  createdAt!: Date
}
