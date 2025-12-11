'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Filter } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  icon?: string | null
}

interface CategoryFilterProps {
  categories: Category[]
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get('category')

  const handleCategoryClick = (slug: string | null) => {
    if (slug) {
      router.push(`/?category=${slug}`)
    } else {
      router.push('/')
    }
  }

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-primary-500" />
        <h2 className="text-xl font-semibold">Categories</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleCategoryClick(null)}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${
            !selectedCategory
              ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white'
              : 'glass hover:bg-dark-100'
          }`}
        >
          All Products
        </motion.button>
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCategoryClick(category.slug)}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === category.slug
                ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white'
                : 'glass hover:bg-dark-100'
            }`}
          >
            {category.icon && <span className="mr-2">{category.icon}</span>}
            {category.name}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
