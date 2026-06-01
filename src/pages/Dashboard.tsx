import { DollarSign, Users, ShoppingCart, TrendingUp } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from 'recharts'
import StatsCard from '../components/StatsCard'
import { statsData, revenueData, weeklyData, activityFeed } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'

const iconMap = [DollarSign, Users, ShoppingCart, TrendingUp]

const typeColors: Record<string, string> = {
  success: 'bg-emerald-400/10 text-emerald-400',
  info: 'bg-blue-400/10 text-blue-400',
  warning: 'bg-yellow-400/10 text-yellow-400',
  danger: 'bg-red-400/10 text-red-400',
}

export default function Dashboard() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.1)'
  const textColor = theme === 'dark' ? '#7a7aa0' : '#9ca3af'

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Dashboard</h1>
          <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-1">Your business at a glance</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-2 rounded-lg text-sm bg-[var(--color-dark-800)] light:bg-gray-50 border border-[var(--color-dark-600)] light:border-gray-200 text-[var(--color-dark-200)] light:text-gray-700 focus:outline-none focus:border-accent-500">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, i) => (
          <StatsCard
            key={stat.title}
            {...stat}
            icon={iconMap[i]}
            index={i}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900">Revenue Overview</h3>
              <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-0.5">Monthly revenue & orders</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ordersGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: theme === 'dark' ? '#1a1a24' : '#fff',
                  border: theme === 'dark' ? '1px solid #24243a' : '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: theme === 'dark' ? '#c0c0d8' : '#1e293b',
                }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revenueGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="orders" stroke="#8b5cf6" fill="url(#ordersGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Chart */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900">Weekly Traffic</h3>
              <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-0.5">Visitors & conversions</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: theme === 'dark' ? '#1a1a24' : '#fff',
                  border: theme === 'dark' ? '1px solid #24243a' : '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: theme === 'dark' ? '#c0c0d8' : '#1e293b',
                }}
              />
              <Bar dataKey="visitors" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="conversions" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {activityFeed.map(item => (
            <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-[var(--color-dark-800)]/50 light:hover:bg-gray-50 transition-colors">
              <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${typeColors[item.type]}`}>
                {item.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[var(--color-dark-200)] light:text-gray-700">
                  <span className="font-semibold text-[var(--color-dark-100)] light:text-gray-900">{item.user}</span>{' '}
                  {item.action}{' '}
                  {item.target && <span className="font-medium text-accent-400">{item.target}</span>}
                </p>
              </div>
              <span className="text-xs text-[var(--color-dark-400)] light:text-gray-400 flex-shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
