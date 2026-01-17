import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity({ name: 'subscriptions' })
export class SubscriptionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ nullable: true })
  userId?: string

  @Column({ nullable: true })
  stripeCustomerId?: string

  @Column({ nullable: true })
  stripeSubscriptionId?: string

  @Column({ default: 'inactive' })
  status!: string

  @Column({ nullable: true, type: 'datetime' })
  currentPeriodEnd?: Date

  @Column({ nullable: true })
  plan?: string

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date
}
