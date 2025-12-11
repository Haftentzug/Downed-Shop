'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'

interface Product {
  id: string
  name: string
  description: string
  price: number
  type: string
  stock: number
  imageUrl: string | null
  category: {
    name: string
  }
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = async () => {
    if (product.stock <= 0) {
      toast.error('Out of stock')
      return
    }

    setIsAdding(true)
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl || undefined,
      type: product.type,
    })

    toast.success('Added to cart')
    setTimeout(() => setIsAdding(false), 1000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card group"
    >
      {/* Product Image Area */}
      <div className="relative h-48 bg-gradient-to-br from-gray-900 to-gray-800 rounded-t-lg overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-4xl font-bold text-gray-700">{product.name.charAt(0)}</div>
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute top-3 right-3">
          {product.stock > 0 ? (
            <span className="badge badge-success text-xs">
              {product.stock} Available
            </span>
          ) : (
            <span className="badge badge-error text-xs">
              Sold Out
            </span>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="badge badge-neutral text-xs">
            {product.category.name}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-white">
              ${product.price.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">
              {product.type.replace('_', ' ')}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0 || isAdding}
            className={`btn-primary flex items-center gap-2 ${
              product.stock <= 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {isAdding ? 'Adding...' : 'Add'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}
