'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  FolderOpen,
  Ticket,
  ShoppingCart,
  Tag,
  LogOut,
  Home,
} from 'lucide-react'
import { signOut } from 'next-auth/react'

export function AdminSidebar() {
  const pathname = usePathname()

  const links = [
    { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/products', icon: Package, label: 'Products' },
    { href: '/admin/categories', icon: FolderOpen, label: 'Categories' },
    { href: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
    { href: '/admin/coupons', icon: Tag, label: 'Coupons' },
    { href: '/admin/tickets', icon: Ticket, label: 'Tickets' },
  ]

  return (
    <aside className="w-64 glass border-r border-dark-200 p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold gradient-text">Admin Panel</h2>
      </div>

      <nav className="space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white'
                  : 'hover:bg-dark-100 text-gray-400'
              }`}
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto pt-8 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-dark-100 text-gray-400 transition-all"
        >
          <Home className="w-5 h-5" />
          Back to Shop
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-dark-100 text-red-400 transition-all w-full"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
