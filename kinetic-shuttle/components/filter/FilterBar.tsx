'use client'
import type { Category, FilterState } from '@/types'

type FilterBarProps = {
  categories: Category[]
  filters: FilterState
  resultLabel: string
  onCategoryChange: (slug: string) => void
  onFilterChange: (key: keyof FilterState, value: string) => void
}

export function FilterBar({ categories, filters, resultLabel, onCategoryChange, onFilterChange }: FilterBarProps) {
  const activeCategory = categories.find(c => c.slug === filters.category)

  return (
    <div className="sticky top-0 z-30 backdrop-blur-md bg-[var(--color-surface)]/92 border-b border-[var(--color-border)] pb-3 pt-4">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-4">
        {/* Hàng 1: Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => onCategoryChange('')}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all ${
              !filters.category
                ? 'bg-[var(--color-primary-container)] text-white font-bold font-headline'
                : 'bg-[var(--color-bg-container)] text-[var(--color-text-primary)] hover:bg-[#dfe4e1]'
            }`}
          >
            Tất cả
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.slug)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all flex items-center gap-2 ${
                filters.category === cat.slug
                  ? 'bg-[var(--color-primary-container)] text-white font-bold font-headline'
                  : 'bg-[var(--color-bg-container)] text-[var(--color-text-primary)] hover:bg-[#dfe4e1]'
              }`}
            >
              <i className={cat.icon}></i>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Hàng 2: Subcategories (nếu có) */}
        {activeCategory && activeCategory.subcategories && activeCategory.subcategories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar animate-in slide-in-from-top-2 fade-in pb-1">
            <button
              onClick={() => onFilterChange('subcategory', '')}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs transition-all ${
                !filters.subcategory
                  ? 'bg-[var(--color-primary-container)] text-white font-bold font-headline'
                  : 'bg-[var(--color-bg-container)] text-[var(--color-text-primary)] hover:bg-[#dfe4e1]'
              }`}
            >
              Tất cả
            </button>
            {activeCategory.subcategories.map(sub => (
              <button
                key={sub.id}
                onClick={() => onFilterChange('subcategory', sub.slug)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs transition-all ${
                  filters.subcategory === sub.slug
                    ? 'bg-[var(--color-primary-container)] text-white font-bold font-headline'
                    : 'bg-[var(--color-bg-container)] text-[var(--color-text-primary)] hover:bg-[#dfe4e1]'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        {/* Hàng 3: Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-dashed border-[var(--color-border)]">
          <div className="flex items-center gap-2">
            <select
              value={filters.platform}
              onChange={(e) => onFilterChange('platform', e.target.value)}
              className="bg-white border border-[var(--color-border)] rounded-md px-3 py-1.5 text-sm outline-none focus:border-[var(--color-primary-container)]"
            >
              <option value="">Tất cả sàn</option>
              <option value="shopee">Shopee</option>
              <option value="tiktok">TikTok Shop</option>
            </select>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--color-text-muted)] hidden sm:inline-block">
              {resultLabel}
            </span>
            <select
              value={filters.sort}
              onChange={(e) => onFilterChange('sort', e.target.value)}
              className="bg-white border border-[var(--color-border)] rounded-md px-3 py-1.5 text-sm outline-none focus:border-[var(--color-primary-container)]"
            >
              <option value="newest">Mới nhất</option>
              <option value="name_asc">Tên A-Z</option>
              <option value="brand">Thương hiệu</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
