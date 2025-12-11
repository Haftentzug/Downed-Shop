import { Navbar } from '@/components/ui/Navbar'
import { TicketForm } from '@/components/support/TicketForm'
import { MessageCircle, ExternalLink } from 'lucide-react'

export default function SupportPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-4">
          <MessageCircle className="w-10 h-10 text-primary-500" />
          <h1 className="text-4xl font-bold">Support</h1>
        </div>

        <p className="text-gray-400 mb-8">
          Need help? Create a support ticket below or visit our Discord community for faster assistance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <a
            href="https://discord.downed.biz"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl p-6 hover:bg-dark-100 transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold">Discord Support</h3>
              <ExternalLink className="w-5 h-5 text-primary-500 group-hover:translate-x-1 transition-transform" />
            </div>
            <p className="text-gray-400 text-sm mb-3">
              Get instant help from our community and support team on Discord.
            </p>
            <div className="text-primary-500 font-semibold text-sm">
              discord.downed.biz →
            </div>
          </a>

          <div className="glass rounded-xl p-6">
            <h3 className="text-xl font-bold mb-3">Response Time</h3>
            <p className="text-gray-400 text-sm mb-3">
              We typically respond to tickets within 24 hours.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-400 text-sm font-semibold">Usually faster on Discord</span>
            </div>
          </div>
        </div>

        <TicketForm />
      </main>
    </div>
  )
}
