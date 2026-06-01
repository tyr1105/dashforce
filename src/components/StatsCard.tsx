import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  description: string
  icon: LucideIcon
  index?: number
}

export default function StatsCard({ title, value, change, changeType, description, icon: Icon, index = 0 }: StatsCardProps) {
  return (
    <div
      className="glass glass-hover rounded-xl p-6 transition-all duration-300 animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[var(--color-dark-300)] light:text-gray-500">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-dark-100)] light:text-gray-900">{value}</p>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-lg gradient-bg opacity-90">
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="flex items-center mt-4 gap-2">
        {changeType === 'positive' ? (
          <span className="flex items-center text-sm font-medium text-emerald-400 light:text-emerald-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            {change}
          </span>
        ) : (
          <span className="flex items-center text-sm font-medium text-red-400 light:text-red-500">
            <TrendingDown className="w-4 h-4 mr-1" />
            {change}
          </span>
        )}
        <span className="text-sm text-[var(--color-dark-400)] light:text-gray-400">{description}</span>
      </div>
    </div>
  )
}
