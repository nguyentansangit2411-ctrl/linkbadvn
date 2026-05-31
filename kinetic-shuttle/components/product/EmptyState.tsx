export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
      <span className="text-6xl">🏸</span>
      <p className="text-[var(--color-text-muted)] text-base">Chưa có sản phẩm trong danh mục này</p>
      <button
        onClick={onReset}
        className="px-6 py-2.5 bg-[var(--color-primary-container)] text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all"
      >
        Xem tất cả sản phẩm
      </button>
    </div>
  )
}
