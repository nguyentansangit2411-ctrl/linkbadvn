import { useState, useEffect, useCallback } from 'react'
import type { FilterState, Product } from '@/types'

const DEFAULT_FILTERS: FilterState = {
  category: '', subcategory: '', platform: '', sort: 'newest', search: ''
}

export function useProducts() {
  const [filters,  setFilters]  = useState<FilterState>(DEFAULT_FILTERS)
  const [products, setProducts] = useState<Product[]>([])
  const [loading,  setLoading]  = useState(true)
  const [total,    setTotal]    = useState(0)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })

      const res  = await fetch(`/api/products?${params}`)
      if (!res.ok) throw new Error(`API error ${res.status}`)
      const data = await res.json()
      setProducts(data.products ?? [])
      setTotal(data.total ?? 0)
    } catch (err) {
      console.error('[useProducts]', err)
      setProducts([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const setCategory = (slug: string) =>
    setFilters(prev => ({ ...prev, category: slug, subcategory: '' }))

  const setFilter = (key: keyof FilterState, value: string) =>
    setFilters(prev => ({ ...prev, [key]: value }))

  const resetFilters = () => setFilters(DEFAULT_FILTERS)

  const resultLabel = (() => {
    const parts: string[] = []
    if (filters.category) parts.push(filters.category)
    if (filters.platform) parts.push(filters.platform === 'shopee' ? 'Shopee' : 'TikTok Shop')
    parts.push(`${total} sản phẩm`)
    return parts.join(' · ')
  })()

  return { products, loading, total, filters, resultLabel, setCategory, setFilter, resetFilters }
}
