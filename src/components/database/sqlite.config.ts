import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { UserEntity } from './entities/User'
import { SubscriptionEntity } from './entities/Subscription'
import { PaymentEntity } from './entities/Payment'
import { EventEntity } from './entities/Event'
import { ContactEntity } from './entities/Contact'
import { DealEntity } from './entities/Deal'

const dbPath = process.env.DATABASE_URL?.startsWith('file:')
  ? process.env.DATABASE_URL.replace('file:', '')
  : './fcsdb.sqlite'

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: dbPath,
  synchronize: true,
  logging: false,
  entities: [UserEntity, SubscriptionEntity, PaymentEntity, EventEntity, ContactEntity, DealEntity],
})

let initialized: Promise<DataSource> | null = null
export async function getDataSource() {
  if (AppDataSource.isInitialized) return AppDataSource
  if (!initialized) initialized = AppDataSource.initialize()
  return initialized
}
