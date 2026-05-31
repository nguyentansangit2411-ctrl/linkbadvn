'use client'
import Image from 'next/image'
import type { Product } from '@/types'

export function ProductCard({ product }: { product: Product }) {
  const hasShopee = !!product.shopee_url
  const hasTiktok = !!product.tiktok_url
  const hasBoth   = hasShopee && hasTiktok

  // GET redirect — window.open() gọi trực tiếp (không async) tránh popup blocker
  const handleClick = (platform: 'shopee' | 'tiktok') => {
    window.open(
      `/api/track-click?pid=${product.id}&p=${platform}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <article className="
      bg-white rounded-[1rem] border border-[var(--color-border)]
      hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.10)]
      transition-all duration-200 overflow-hidden
    ">
      <div className="relative aspect-square overflow-hidden bg-[var(--color-surface-low)]">
        {/* Fallback emoji — luôn render, ảnh đè lên nếu có */}
        <span className="absolute inset-0 flex items-center justify-center text-4xl select-none">
          🏸
        </span>

        {product.image_url && (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover z-10"
            sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            onError={(e) => {
              // Ảnh bị xoá khỏi Storage → ẩn đi, emoji fallback hiện ra
              ;(e.target as HTMLImageElement).style.display = 'none'
            }}
          />
        )}

        <span className="
          absolute top-2 left-2 z-20
          bg-white/90 text-[var(--color-text-primary)]
          text-[11px] font-semibold tracking-wide uppercase
          px-2 py-0.5 rounded-sm
        ">
          {product.category_name}
        </span>

        <div className="absolute top-2 right-2 z-20 flex gap-1">
          {hasShopee && (
            <span className="w-6 h-6 rounded-full bg-[var(--color-shopee)] flex items-center justify-center text-white text-[10px] font-bold">S</span>
          )}
          {hasTiktok && (
            <span className="w-6 h-6 rounded-full bg-[var(--color-tiktok)] flex items-center justify-center text-white text-[10px] font-bold">T</span>
          )}
        </div>
      </div>

      <div className="p-3">
        {product.brand && (
          <p className="text-[11px] font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)] mb-1">
            {product.brand}
          </p>
        )}

        <p className="font-headline font-bold text-sm text-[var(--color-text-primary)] line-clamp-2 leading-tight mb-3">
          {product.name}
        </p>

        {hasBoth ? (
          <div className="flex gap-2">
            <button onClick={() => handleClick('shopee')}
              className="flex-1 py-2 rounded-md bg-[var(--color-shopee)] text-white text-xs font-semibold tracking-wide hover:opacity-90 active:scale-95 transition-all">
              SHOPEE
            </button>
            <button onClick={() => handleClick('tiktok')}
              className="flex-1 py-2 rounded-md bg-[var(--color-tiktok)] text-white text-xs font-semibold tracking-wide hover:opacity-80 active:scale-95 transition-all">
              TIKTOK
            </button>
          </div>
        ) : hasShopee ? (
          <button onClick={() => handleClick('shopee')}
            className="w-full py-2.5 rounded-md bg-[var(--color-shopee)] text-white text-xs font-semibold tracking-wide hover:opacity-90 active:scale-95 transition-all">
            XEM TRÊN SHOPEE
          </button>
        ) : (
          <button onClick={() => handleClick('tiktok')}
            className="w-full py-2.5 rounded-md bg-[var(--color-tiktok)] text-white text-xs font-semibold tracking-wide hover:opacity-80 active:scale-95 transition-all">
            XEM TRÊN TIKTOK
          </button>
        )}
      </div>
    </article>
  )
}
