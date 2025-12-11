'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { Send, AlertCircle } from 'lucide-react'

export function TicketForm() {
  const { data: session } = useSession()
  const router = useRouter()
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!session) {
      toast.error('Please login to create a ticket')
      router.push('/auth/login')
      return
    }

    if (!subject.trim() || !description.trim()) {
      toast.error('Please fill in all fields')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, description, priority }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to create ticket')
      }

      toast.success('Ticket created successfully! We will respond soon.')
      setSubject('')
      setDescription('')
      setPriority('MEDIUM')
    } catch (error: any) {
      toast.error(error.message || 'Failed to create ticket')
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return (
      <div className="glass rounded-xl p-8 text-center">
        <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Login Required</h3>
        <p className="text-gray-400 mb-6">
          You need to be logged in to create a support ticket.
        </p>
        <button
          onClick={() => router.push('/auth/login')}
          className="px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg font-semibold hover:from-primary-600 hover:to-purple-700 transition-all btn-glow"
        >
          Login Now
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-xl p-8 space-y-6">
      <h2 className="text-2xl font-bold mb-6">Create Support Ticket</h2>

      <div>
        <label className="block text-sm font-medium mb-2">
          Subject <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-4 py-3 bg-dark-100 border border-dark-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          placeholder="Brief description of your issue"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Priority <span className="text-red-500">*</span>
        </label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full px-4 py-3 bg-dark-100 border border-dark-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
        >
          <option value="LOW">Low - General question</option>
          <option value="MEDIUM">Medium - Issue with order</option>
          <option value="HIGH">High - Payment problem</option>
          <option value="URGENT">Urgent - Critical issue</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={6}
          className="w-full px-4 py-3 bg-dark-100 border border-dark-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
          placeholder="Please provide as much detail as possible about your issue..."
          required
        />
        <p className="text-xs text-gray-500 mt-2">
          Include relevant information like order ID, error messages, etc.
        </p>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
        <p className="text-sm text-blue-200">
          <strong>Tip:</strong> For faster response, join our Discord at{' '}
          <a
            href="https://discord.downed.biz"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold hover:text-blue-100"
          >
            discord.downed.biz
          </a>
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg font-semibold hover:from-primary-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 btn-glow"
      >
        <Send className="w-5 h-5" />
        {loading ? 'Sending...' : 'Create Ticket'}
      </button>
    </form>
  )
}
