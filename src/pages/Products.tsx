import { Star, Package, TrendingUp } from 'lucide-react'
import { productsData } from '../data/mockData'

const statusStyles = {
  active: 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20',
  draft: 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20',
  archived: 'bg-gray-400/10 text-gray-400 border border-gray-400/20',
}

const categoryColors: Record<string, string> = {
  License: 'bg-accent-500/10 text-accent-400',
  'Add-on': 'bg-violet-500/10 text-violet-400',
  Module: 'bg-blue-500/10 text-blue-400',
  Theme: 'bg-emerald-500/10 text-emerald-400',
}

export default function Products() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Products</h1>
          <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-1">Manage your product catalog</p>
        </div>
        <button className="px-4 py-2 rounded-lg text-sm font-medium gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all">
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {productsData.map((product, i) => (
          <div
            key={product.id}
            className="glass glass-hover rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {/* Product Image Placeholder */}
            <div className="h-40 relative overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${
                    product.category === 'License' ? '#6366f1, #8b5cf6' :
                    product.category === 'Add-on' ? '#8b5cf6, #a78bfa' :
                    product.category === 'Module' ? '#3b82f6, #6366f1' :
                    '#6366f1, #ec4899'
                  })`,
                  opacity: 0.6,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-900)] light:from-white to-transparent opacity-60" />
              <div className="absolute top-3 right-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[product.status]}`}>
                  {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                </span>
              </div>
              <div className="absolute bottom-3 left-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors[product.category] || 'bg-gray-500/10 text-gray-400'}`}>
                  {product.category}
                </span>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-[var(--color-dark-100)] light:text-gray-900 group-hover:text-accent-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold mt-1 text-[var(--color-dark-100)] light:text-gray-900">{product.price}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[var(--color-dark-700)] light:border-gray-200">
                <div className="flex items-center gap-1.5 text-sm text-[var(--color-dark-300)] light:text-gray-500">
                  <Package className="w-4 h-4" />
                  <span>{product.sold} sold</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-[var(--color-dark-300)] light:text-gray-500">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{product.rating}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-[var(--color-dark-300)] light:text-gray-500">
                  <TrendingUp className="w-4 h-4" />
                  <span>{product.stock === 999 ? '∞' : product.stock}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
