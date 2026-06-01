import DataTable from '../components/DataTable'
import type { User, UserStatus } from '../data/mockData'
import { usersData } from '../data/mockData'

const statusStyles: Record<UserStatus, string> = {
  active: 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20',
  inactive: 'bg-gray-400/10 text-gray-400 border border-gray-400/20',
  pending: 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20',
}

export default function Users() {
  const columns = [
    {
      key: 'name',
      label: 'User',
      sortable: true,
      render: (user: User) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <p className="font-medium text-[var(--color-dark-100)] light:text-gray-900">{user.name}</p>
            <p className="text-xs text-[var(--color-dark-400)] light:text-gray-500">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (user: User) => (
        <span className="text-[var(--color-dark-200)] light:text-gray-600">{user.role}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (user: User) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[user.status]}`}>
          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
        </span>
      ),
    },
    {
      key: 'plan',
      label: 'Plan',
      sortable: true,
      render: (user: User) => (
        <span className="text-[var(--color-dark-200)] light:text-gray-600">{user.plan}</span>
      ),
    },
    {
      key: 'joined',
      label: 'Joined',
      sortable: true,
      render: (user: User) => (
        <span className="text-[var(--color-dark-300)] light:text-gray-500">{user.joined}</span>
      ),
    },
    {
      key: 'spent',
      label: 'Total Spent',
      sortable: true,
      render: (user: User) => (
        <span className="font-medium text-[var(--color-dark-100)] light:text-gray-900">{user.spent}</span>
      ),
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Users</h1>
          <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-1">Manage your user base</p>
        </div>
        <button className="px-4 py-2 rounded-lg text-sm font-medium gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all">
          Add User
        </button>
      </div>
      <DataTable
        data={usersData as unknown as Record<string, unknown>[]}
        columns={columns as never}
        searchPlaceholder="Search users..."
        searchKeys={['name', 'email' as unknown as keyof Record<string, unknown>]}
      />
    </div>
  )
}
