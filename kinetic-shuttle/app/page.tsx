'use client'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FilterBar } from '@/components/filter/FilterBar'
import { ProductGrid } from '@/components/product/ProductGrid'
import { useCategories } from '@/hooks/useCategories'
import { useProducts } from '@/hooks/useProducts'

export default function Home() {
  const { categories, loading: categoriesLoading } = useCategories()
  const { products, loading: productsLoading, filters, resultLabel, setCategory, setFilter, resetFilters } = useProducts()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {!categoriesLoading && (
        <FilterBar 
          categories={categories}
          filters={filters}
          resultLabel={resultLabel}
          onCategoryChange={setCategory}
          onFilterChange={setFilter}
        />
      )}

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-8 py-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-2xl font-headline font-bold text-[var(--color-text-primary)]">
              Sản phẩm nổi bật
            </h1>
            <p className="text-[var(--color-text-muted)] mt-1">Cập nhật liên tục từ các đối tác</p>
          </div>
        </div>

        <ProductGrid 
          products={products}
          loading={productsLoading}
          onReset={resetFilters}
        />
      </main>

      <Footer />
    </div>
  )
}
