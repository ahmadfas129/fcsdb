import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm'

@Entity({ name: 'payments' })
export class PaymentEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ nullable: true })
  userId?: string

  @Column({ nullable: true })
  subscriptionId?: string

  @Column({ nullable: true })
  stripePaymentIntentId?: string

  @Column('integer')
  amount!: number

  @Column({ default: 'usd' })
  currency!: string

  @Column({ default: 'succeeded' })
  status!: string

  @CreateDateColumn()
  createdAt!: Date
}
