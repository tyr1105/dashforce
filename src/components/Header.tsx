import { Menu, Bell } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

interface HeaderProps {
  collapsed: boolean
  setMobileOpen: (v: boolean) => void
}

export default function Header({ collapsed, setMobileOpen }: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-30 flex items-center justify-between h-16 px-6 
        border-b border-[var(--color-dark-700)] light:border-gray-200
        bg-[var(--color-dark-950)]/80 light:bg-white/80 backdrop-blur-xl
        transition-all duration-300 ${collapsed ? 'lg:ml-[72px]' : 'lg:ml-64'}`}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg
            text-[var(--color-dark-300)] hover:text-[var(--color-dark-100)] 
            hover:bg-[var(--color-dark-800)] light:text-gray-500 light:hover:text-gray-700 light:hover:bg-gray-100
            transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900">
            Welcome back
          </h2>
          <p className="text-xs text-[var(--color-dark-400)] light:text-gray-500">
            Here's what's happening with your projects today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          className="relative flex items-center justify-center w-9 h-9 rounded-lg transition-all
            hover:bg-[var(--color-dark-800)] light:hover:bg-gray-100
            text-[var(--color-dark-300)] hover:text-[var(--color-dark-100)] 
            light:text-gray-500 light:hover:text-gray-700"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
        </button>
        <button
          className="flex items-center gap-3 ml-2 pl-3 pr-1 py-1 rounded-xl 
            hover:bg-[var(--color-dark-800)] light:hover:bg-gray-100 transition-all"
        >
          <span className="hidden sm:block text-sm font-medium text-[var(--color-dark-200)] light:text-gray-700">Alex</span>
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white text-xs font-bold">
            A
          </div>
        </button>
      </div>
    </header>
  )
}
