import { Navbar } from '@/components/ui/Navbar'
import { Hero } from '@/components/shop/Hero'
import { ProductGrid } from '@/components/shop/ProductGrid'
import { CategoryFilter } from '@/components/shop/CategoryFilter'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function HomePage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const categories = await prisma.category.findMany({
    orderBy: { order: 'asc' },
  })

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(searchParams.category && {
        category: {
          slug: searchParams.category,
        },
      }),
    },
    include: {
      category: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryFilter categories={categories} />
        <ProductGrid products={products} />
      </main>
      <footer className="glass border-t border-dark-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">© 2025 DownedMarket. All rights reserved.</p>
            <p className="text-sm">
              For alternative payment methods, please open a ticket at{' '}
              <a
                href="https://discord.downed.biz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 hover:text-primary-400"
              >
                discord.downed.biz
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
