'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [log, setLog] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setLog('Attempting login...')

    const supabase = createClient()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setLog('ERROR: ' + error.message)
      setLoading(false)
      return
    }

    setLog('Login OK. Redirecting...')
    window.location.href = '/admin'
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className='flex md:flex-row flex-col gap-2 items-center justify-center'>
            <img src="/images/logo.png" width={32} height={32} alt="" />
            <p className="font-display font-bold text-2xl text-text-primary">The Cake Corner By Himaya</p>

          </div>
          <p className="text-text-muted text-sm mt-1">Admin sign in</p>
        </div>

        <form onSubmit={handleLogin} className="card p-8 space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              type="email" required className="input-field"
              placeholder="admin@example.com"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              type="password" required className="input-field"
              placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </div>

          {log && (
            <p className="text-sm bg-cream-dark rounded-xl px-4 py-3 text-text-secondary break-all">
              {log}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <div className="flex justify-center">
          <a href="/" className="text-xs text-text-muted underline text-center my-2">Back to Site</a>
        </div>
      </div>
    </div>
  )
}