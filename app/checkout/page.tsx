'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Navbar } from '@/components/ui/Navbar'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'
import QRCode from 'qrcode'
import { Copy, Check, Bitcoin, Wallet } from 'lucide-react'

export default function CheckoutPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { items, getTotal, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [paymentAddress, setPaymentAddress] = useState('')
  const [qrCode, setQrCode] = useState('')
  const [copied, setCopied] = useState(false)
  const [orderId, setOrderId] = useState('')

  useEffect(() => {
    if (!session) {
      router.push('/auth/login')
      return
    }

    if (items.length === 0) {
      router.push('/cart')
      return
    }

    createOrder()
  }, [])

  const createOrder = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })

      const order = await res.json()

      if (!res.ok) throw new Error(order.error)

      setOrderId(order.id)

      // Generate crypto payment address (mock - replace with real crypto API)
      const mockAddress = 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
      setPaymentAddress(mockAddress)

      // Generate QR code
      const qr = await QRCode.toDataURL(mockAddress)
      setQrCode(qr)

      toast.success('Order created! Please send payment.')
    } catch (error: any) {
      toast.error(error.message)
      router.push('/cart')
    } finally {
      setLoading(false)
    }
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(paymentAddress)
    setCopied(true)
    toast.success('Address copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="animate-spin w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p>Creating your order...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center flex items-center justify-center gap-3">
          <Bitcoin className="w-10 h-10 text-primary-500" />
          Checkout
        </h1>

        <div className="glass rounded-xl p-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Wallet className="w-6 h-6 text-primary-500" />
            <h2 className="text-2xl font-bold">Pay with Cryptocurrency</h2>
          </div>

          <div className="mb-8">
            <p className="text-center text-gray-400 mb-4">
              Send{' '}
              <span className="text-3xl font-bold gradient-text block my-2">
                ${getTotal().toFixed(2)}
              </span>
              worth of BTC to the address below:
            </p>

            {qrCode && (
              <div className="bg-white p-4 rounded-lg inline-block mx-auto mb-4">
                <img src={qrCode} alt="QR Code" className="w-64 h-64 mx-auto" />
              </div>
            )}

            <div className="flex items-center gap-2 bg-dark-100 p-4 rounded-lg border border-dark-200">
              <code className="flex-1 text-sm break-all font-mono">{paymentAddress}</code>
              <button
                onClick={copyAddress}
                className="p-2 hover:bg-dark-200 rounded-lg transition-colors flex-shrink-0"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <div className="bg-primary-500/10 border border-primary-500/20 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-2 text-primary-400">Accepted Cryptocurrencies:</h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Bitcoin (BTC)</li>
              <li>• Ethereum (ETH)</li>
              <li>• USDT (TRC20/ERC20)</li>
            </ul>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-200 text-center">
              <strong>Alternative Payment Methods:</strong><br />
              For other payment options, please open a ticket at{' '}
              <a
                href="https://discord.downed.biz"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:text-yellow-100"
              >
                discord.downed.biz
              </a>
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => router.push('/orders')}
              className="w-full py-3 bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg font-semibold hover:from-primary-600 hover:to-purple-700 transition-all btn-glow"
            >
              View Order Status
            </button>
            <button
              onClick={() => router.push('/')}
              className="w-full py-3 glass rounded-lg font-semibold hover:bg-dark-100 transition-all"
            >
              Back to Shop
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-6">
            Order ID: {orderId}
          </p>
        </div>
      </main>
    </div>
  )
}
