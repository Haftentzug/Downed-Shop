import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user from environment variables
  const adminUsername = process.env.ADMIN_USERNAME || 'admin'
  const adminPassword = process.env.ADMIN_PASSWORD || 'changeme123'
  const hashedPassword = await bcrypt.hash(adminPassword, 10)

  const admin = await prisma.user.upsert({
    where: { username: adminUsername },
    update: {},
    create: {
      username: adminUsername,
      email: 'admin@example.com',
      password: hashedPassword,
      isAdmin: true,
    },
  })

  console.log('✅ Admin user created:', admin.username)

  // Create sample categories
  const categories = [
    { name: 'Gaming Accounts', slug: 'gaming-accounts', icon: '🎮', order: 1 },
    { name: 'Software Licenses', slug: 'software-licenses', icon: '💻', order: 2 },
    { name: 'Streaming Accounts', slug: 'streaming-accounts', icon: '📺', order: 3 },
    { name: 'VPN & Security', slug: 'vpn-security', icon: '🔒', order: 4 },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
  }

  console.log('✅ Categories created')

  // Create sample coupon
  await prisma.coupon.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      discount: 10,
      isPercentage: true,
      maxUses: 100,
      isActive: true,
    },
  })

  console.log('✅ Sample coupon created: WELCOME10 (10% off)')

  console.log('✅ Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
