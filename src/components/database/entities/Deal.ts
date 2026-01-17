import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity({ name: 'deals' })
export class DealEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column()
  title!: string

  @Column('integer', { default: 0 })
  amount!: number

  @Column({ default: 'open' })
  status!: 'open' | 'won' | 'lost'

  @Column({ nullable: true })
  contactId?: string

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date
}
