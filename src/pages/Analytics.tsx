import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { useTheme } from '../contexts/ThemeContext'
import { trafficSources, performanceData, conversionFunnel, analyticsMetrics } from '../data/mockData'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function Analytics() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.1)'
  const textColor = theme === 'dark' ? '#7a7aa0' : '#9ca3af'

  const tooltipStyle = {
    background: theme === 'dark' ? '#1a1a24' : '#fff',
    border: theme === 'dark' ? '1px solid #24243a' : '1px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '13px',
    color: theme === 'dark' ? '#c0c0d8' : '#1e293b',
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Analytics</h1>
          <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-1">Detailed metrics and insights</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsMetrics.map((m, i) => (
          <div key={i} className="glass glass-hover rounded-xl p-5 transition-all">
            <p className="text-sm text-[var(--color-dark-300)] light:text-gray-500">{m.label}</p>
            <p className="text-2xl font-bold mt-2 text-[var(--color-dark-100)] light:text-gray-900">{m.value}</p>
            <div className="flex items-center mt-2 text-sm">
              {m.change.startsWith('+') ? (
                <span className="flex items-center gap-0.5 text-emerald-400">
                  <ArrowUpRight className="w-4 h-4" />{m.change}
                </span>
              ) : (
                <span className="flex items-center gap-0.5 text-emerald-400">
                  <ArrowDownRight className="w-4 h-4" />{m.change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 glass rounded-xl p-6">
          <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900 mb-6">Performance Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="uvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Area type="monotone" dataKey="pageViews" stroke="#6366f1" fill="url(#pvGrad)" strokeWidth={2} name="Page Views" />
              <Area type="monotone" dataKey="uniqueVisitors" stroke="#8b5cf6" fill="url(#uvGrad)" strokeWidth={2} name="Unique Visitors" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources Pie */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900 mb-6">Traffic Sources</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={trafficSources}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {trafficSources.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {trafficSources.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-[var(--color-dark-300)] light:text-gray-500">{s.name}</span>
                </div>
                <span className="font-medium text-[var(--color-dark-200)] light:text-gray-700">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bounce Rate + Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-6">
          <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900 mb-6">Bounce Rate Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="bounceRate" fill="#a78bfa" radius={[4, 4, 0, 0]} name="Bounce Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-xl p-6">
          <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900 mb-6">Conversion Funnel</h3>
          <div className="space-y-3">
            {conversionFunnel.map((stage, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-[var(--color-dark-200)] light:text-gray-700 font-medium">{stage.stage}</span>
                  <span className="text-[var(--color-dark-400)] light:text-gray-500">{stage.count.toLocaleString()} ({stage.percentage}%)</span>
                </div>
                <div className="w-full h-3 rounded-full bg-[var(--color-dark-700)] light:bg-gray-200 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${stage.percentage}%`,
                      background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
