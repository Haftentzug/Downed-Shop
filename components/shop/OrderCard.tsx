'use client'

import { motion } from 'framer-motion'
import { Package, Clock, CheckCircle, XCircle, Eye } from 'lucide-react'
import { useState } from 'react'

export function OrderCard({ order }: any) {
  const [showDetails, setShowDetails] = useState(false)

  const getStatusColor = () => {
    switch (order.status) {
      case 'COMPLETED':
        return 'text-green-500'
      case 'PAID':
        return 'text-blue-500'
      case 'AWAITING_PAYMENT':
        return 'text-yellow-500'
      case 'CANCELLED':
        return 'text-red-500'
      default:
        return 'text-gray-500'
    }
  }

  const getStatusIcon = () => {
    switch (order.status) {
      case 'COMPLETED':
        return <CheckCircle className="w-5 h-5" />
      case 'CANCELLED':
        return <XCircle className="w-5 h-5" />
      default:
        return <Clock className="w-5 h-5" />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Package className="w-6 h-6 text-primary-500" />
          <div>
            <p className="text-sm text-gray-400">Order ID</p>
            <p className="font-mono text-sm">{order.id.substring(0, 8)}...</p>
          </div>
        </div>
        <div className={`flex items-center gap-2 ${getStatusColor()}`}>
          {getStatusIcon()}
          <span className="font-semibold">{order.status}</span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {order.orderItems.map((item: any) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span className="text-gray-400">
              {item.product.name} x{item.quantity}
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-dark-200 pt-4 flex justify-between items-center mb-4">
        <div className="text-gray-400 text-sm">
          {new Date(order.createdAt).toLocaleDateString()}
        </div>
        <div className="text-2xl font-bold gradient-text">
          ${order.total.toFixed(2)}
        </div>
      </div>

      {order.status === 'COMPLETED' && (
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full py-2 px-4 bg-primary-500 hover:bg-primary-600 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          {showDetails ? 'Hide' : 'View'} Purchase Details
        </button>
      )}

      {showDetails && order.status === 'COMPLETED' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 bg-dark-100 rounded-lg space-y-2"
        >
          {order.orderItems.map((item: any) => (
            <div key={item.id} className="border-b border-dark-200 pb-2 last:border-0">
              <p className="font-semibold mb-1">{item.product.name}</p>
              {item.content ? (
                <pre className="text-xs bg-dark-50 p-2 rounded overflow-x-auto">
                  {item.content}
                </pre>
              ) : (
                <p className="text-sm text-gray-400">Processing delivery...</p>
              )}
            </div>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}
