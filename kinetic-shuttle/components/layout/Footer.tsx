export function Footer() {
  return (
    <footer className="bg-white border-t border-[var(--color-border)] py-8 mt-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 text-center text-sm text-[var(--color-text-muted)]">
        <p>&copy; {new Date().getFullYear()} Kinetic Shuttle. Affiliate Partner of Shopee & TikTok Shop.</p>
        <p className="mt-2 text-xs">Giá sản phẩm có thể thay đổi tùy thời điểm, vui lòng kiểm tra trực tiếp trên sàn thương mại điện tử.</p>
      </div>
    </footer>
  )
}
