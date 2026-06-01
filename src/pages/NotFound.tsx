import { Link } from 'react-router-dom'
import { Zap, ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-dark-950)] light:bg-[#f8fafc] px-6">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl gradient-bg">
            <Zap className="w-6 h-6 text-white" />
          </div>
        </div>

        <h1 className="text-[120px] sm:text-[160px] font-black tracking-tighter leading-none gradient-text opacity-80">
          404
        </h1>

        <div className="mt-6 mb-2">
          <h2 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Page not found</h2>
          <p className="mt-2 text-base text-[var(--color-dark-300)] light:text-gray-500 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium
              border border-[var(--color-dark-600)] light:border-gray-300
              text-[var(--color-dark-200)] light:text-gray-700
              hover:border-accent-500/40 transition-all"
          >
            <Search className="w-4 h-4" />
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
