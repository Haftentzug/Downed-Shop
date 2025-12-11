import { prisma } from '@/lib/prisma'
import { Eye } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      user: {
        select: { username: true },
      },
      orderItems: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'badge-success'
      case 'PAID':
        return 'badge-success'
      case 'AWAITING_PAYMENT':
        return 'badge-warning'
      case 'CANCELLED':
        return 'badge-error'
      default:
        return 'badge-neutral'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="text-gray-400 mt-1">Monitor and manage customer orders</p>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-400 py-12">
                    No orders yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <span className="font-mono text-sm">
                        #{order.id.slice(0, 8)}
                      </span>
                    </td>
                    <td>
                      <span className="font-semibold">{order.user.username}</span>
                    </td>
                    <td>
                      <span className="badge badge-neutral">
                        {order.orderItems.length} items
                      </span>
                    </td>
                    <td className="font-semibold">${order.total.toFixed(2)}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="text-sm text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="p-2 hover:bg-[var(--card-hover)] rounded-lg transition-colors"
                          aria-label="View"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
