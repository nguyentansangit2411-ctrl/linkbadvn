import Link from 'next/link'

export function Header() {
  return (
    <header className="bg-white border-b border-[var(--color-border)] py-4">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-[var(--color-primary)] font-headline font-extrabold text-2xl tracking-tighter">
          <span className="text-3xl">🏸</span>
          Kinetic<span className="text-[var(--color-text-primary)]">Shuttle</span>
        </Link>
      </div>
    </header>
  )
}
