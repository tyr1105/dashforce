import { useState } from 'react'
import DataTable from '../components/DataTable'
import type { Order, OrderStatus } from '../data/mockData'
import { ordersData } from '../data/mockData'

const statusStyles: Record<OrderStatus, string> = {
  completed: 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20',
  processing: 'bg-blue-400/10 text-blue-400 border border-blue-400/20',
  shipped: 'bg-purple-400/10 text-purple-400 border border-purple-400/20',
  cancelled: 'bg-red-400/10 text-red-400 border border-red-400/20',
  refunded: 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20',
}

const allStatuses: OrderStatus[] = ['completed', 'processing', 'shipped', 'cancelled', 'refunded']

export default function Orders() {
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')
  const filtered = filter === 'all' ? ordersData : ordersData.filter(o => o.status === filter)

  const columns = [
    {
      key: 'id',
      label: 'Order ID',
      sortable: true,
      render: (order: Order) => (
        <span className="font-mono text-sm text-accent-400">{order.id}</span>
      ),
    },
    {
      key: 'customer',
      label: 'Customer',
      sortable: true,
      render: (order: Order) => (
        <div>
          <p className="font-medium text-[var(--color-dark-100)] light:text-gray-900">{order.customer}</p>
          <p className="text-xs text-[var(--color-dark-400)] light:text-gray-500">{order.email}</p>
        </div>
      ),
    },
    {
      key: 'product',
      label: 'Product',
      sortable: true,
      render: (order: Order) => (
        <span className="text-[var(--color-dark-200)] light:text-gray-600">{order.product}</span>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (order: Order) => (
        <span className="font-semibold text-[var(--color-dark-100)] light:text-gray-900">{order.amount}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (order: Order) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (order: Order) => (
        <span className="text-[var(--color-dark-300)] light:text-gray-500">{order.date}</span>
      ),
    },
    {
      key: 'paymentMethod',
      label: 'Payment',
      render: (order: Order) => (
        <span className="text-sm text-[var(--color-dark-300)] light:text-gray-500">{order.paymentMethod}</span>
      ),
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Orders</h1>
          <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-1">Track and manage orders</p>
        </div>
        <button className="px-4 py-2 rounded-lg text-sm font-medium gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all">
          Export Orders
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            filter === 'all'
              ? 'gradient-bg text-white shadow-lg shadow-accent-500/20'
              : 'glass text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-700'
          }`}
        >
          All ({ordersData.length})
        </button>
        {allStatuses.map(status => {
          const count = ordersData.filter(o => o.status === status).length
          return (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filter === status
                  ? 'gradient-bg text-white shadow-lg shadow-accent-500/20'
                  : 'glass text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({count})
            </button>
          )
        })}
      </div>

      <DataTable
        data={filtered as unknown as Record<string, unknown>[]}
        columns={columns as never}
        searchPlaceholder="Search orders..."
        searchKeys={['customer' as unknown as keyof Record<string, unknown>, 'id' as unknown as keyof Record<string, unknown>]}
      />
    </div>
  )
}
