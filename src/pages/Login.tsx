import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Zap, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-dark-950)] light:bg-[#f8fafc] px-6">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="glass rounded-2xl p-8">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg gradient-bg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[var(--color-dark-100)] light:text-gray-900">DashForce</span>
          </div>

          <h2 className="text-2xl font-bold text-center text-[var(--color-dark-100)] light:text-gray-900 mb-2">Welcome back</h2>
          <p className="text-sm text-center text-[var(--color-dark-400)] light:text-gray-500 mb-8">
            Sign in to your account to continue
          </p>

          <form onSubmit={e => e.preventDefault()} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-dark-200)] light:text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg text-sm
                  bg-[var(--color-dark-800)] light:bg-gray-50
                  border border-[var(--color-dark-600)] light:border-gray-200
                  text-[var(--color-dark-100)] light:text-gray-900
                  placeholder:text-[var(--color-dark-400)] light:placeholder:text-gray-400
                  focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30
                  transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-dark-200)] light:text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2.5 pr-10 rounded-lg text-sm
                    bg-[var(--color-dark-800)] light:bg-gray-50
                    border border-[var(--color-dark-600)] light:border-gray-200
                    text-[var(--color-dark-100)] light:text-gray-900
                    placeholder:text-[var(--color-dark-400)] light:placeholder:text-gray-400
                    focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30
                    transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-dark-400)] hover:text-[var(--color-dark-200)] light:text-gray-400 light:hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-[var(--color-dark-600)] bg-[var(--color-dark-800)] text-accent-500 focus:ring-accent-500/30" />
                <span className="text-sm text-[var(--color-dark-300)] light:text-gray-500">Remember me</span>
              </label>
              <a href="#" className="text-sm text-accent-400 hover:text-accent-300 transition-colors">Forgot password?</a>
            </div>

            <Link
              to="/dashboard"
              className="flex items-center justify-center w-full py-2.5 rounded-lg text-sm font-semibold gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all hover:-translate-y-0.5"
            >
              Sign In
            </Link>
          </form>

          <p className="text-sm text-center text-[var(--color-dark-400)] light:text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent-400 hover:text-accent-300 font-medium transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
