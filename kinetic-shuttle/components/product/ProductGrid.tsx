import type { Product } from '@/types'
import { ProductCard } from './ProductCard'
import { SkeletonCard } from './SkeletonCard'
import { EmptyState } from './EmptyState'

type ProductGridProps = {
  products: Product[]
  loading: boolean
  onReset: () => void
}

export function ProductGrid({ products, loading, onReset }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return <EmptyState onReset={onReset} />
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
