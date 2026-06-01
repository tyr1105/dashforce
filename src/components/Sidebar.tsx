import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  Settings,
  LogOut,
  ChevronLeft,
  Zap,
} from 'lucide-react'


const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/users', icon: Users, label: 'Users' },
  { path: '/orders', icon: ShoppingCart, label: 'Orders' },
  { path: '/products', icon: Package, label: 'Products' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

interface SidebarProps {
  collapsed: boolean
  setCollapsed: (v: boolean) => void
  mobileOpen: boolean
  setMobileOpen: (v: boolean) => void
}

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen flex flex-col transition-all duration-300 ease-in-out
          bg-[var(--color-dark-900)] light:bg-white 
          border-r border-[var(--color-dark-700)] light:border-gray-200
          ${collapsed ? 'w-[72px]' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-[var(--color-dark-700)] light:border-gray-200">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg gradient-bg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span
              className={`text-lg font-bold tracking-tight text-[var(--color-dark-100)] light:text-gray-900 whitespace-nowrap transition-all duration-300 ${
                collapsed ? 'opacity-0 w-0' : 'opacity-100'
              }`}
            >
              DashForce
            </span>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex ml-auto flex-shrink-0 items-center justify-center w-7 h-7 rounded-md
              text-[var(--color-dark-400)] hover:text-[var(--color-dark-200)] 
              hover:bg-[var(--color-dark-700)] light:text-gray-400 light:hover:text-gray-600 light:hover:bg-gray-100
              transition-all"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
                ${
                  isActive
                    ? 'gradient-bg text-white shadow-lg shadow-accent-500/20'
                    : 'text-[var(--color-dark-300)] hover:text-[var(--color-dark-100)] hover:bg-[var(--color-dark-700)] light:text-gray-500 light:hover:text-gray-900 light:hover:bg-gray-100'
                }
                ${collapsed ? 'justify-center' : ''}
              `}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${!collapsed ? '' : ''}`} />
              <span className={`whitespace-nowrap transition-all duration-300 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-[var(--color-dark-700)] light:border-gray-200">
          <button
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium
              text-[var(--color-dark-400)] hover:text-red-400 hover:bg-red-500/10 
              light:text-gray-400 light:hover:text-red-500 light:hover:bg-red-50
              transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
              Log Out
            </span>
          </button>
        </div>
      </aside>
    </>
  )
}
