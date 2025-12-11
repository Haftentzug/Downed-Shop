import { prisma } from '@/lib/prisma'
import { Eye } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AdminTicketsPage() {
  const tickets = await prisma.ticket.findMany({
    include: {
      user: {
        select: { username: true },
      },
      _count: {
        select: { messages: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'OPEN':
        return 'badge-error'
      case 'IN_PROGRESS':
        return 'badge-warning'
      case 'RESOLVED':
        return 'badge-success'
      case 'CLOSED':
        return 'badge-neutral'
      default:
        return 'badge-neutral'
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'URGENT':
        return 'badge-error'
      case 'HIGH':
        return 'badge-warning'
      case 'MEDIUM':
        return 'badge-neutral'
      case 'LOW':
        return 'badge-success'
      default:
        return 'badge-neutral'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Support Tickets</h1>
        <p className="text-gray-400 mt-1">Manage customer support requests</p>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Customer</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Messages</th>
                <th>Date</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center text-gray-400 py-12">
                    No support tickets yet.
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>
                      <span className="font-mono text-sm">
                        #{ticket.id.slice(0, 8)}
                      </span>
                    </td>
                    <td>
                      <div className="font-semibold line-clamp-1">{ticket.subject}</div>
                      <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                        {ticket.description}
                      </div>
                    </td>
                    <td>
                      <span className="font-semibold">{ticket.user.username}</span>
                    </td>
                    <td>
                      <span className={`badge ${getPriorityBadge(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadge(ticket.status)}`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-neutral">
                        {ticket._count.messages}
                      </span>
                    </td>
                    <td className="text-sm text-gray-400">
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/tickets/${ticket.id}`}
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
