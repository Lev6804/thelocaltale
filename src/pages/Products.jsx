import { useMemo, useState } from 'react'
import { ProductCard } from '../components/ui.jsx'
import { products } from '../data.js'

export default function Products() {
  const [q, setQ] = useState('')
  const list = useMemo(
    () => products.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())),
    [q],
  )
  return (
    <>
      <section className="bg-cream py-8 text-center">
        <h1 className="text-3xl uppercase tracking-wide md:text-4xl">Danh mục sản phẩm</h1>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-8 md:px-10">
        <div className="mb-6 flex justify-end">
          <label className="sr-only" htmlFor="search">Tìm sản phẩm</label>
          <input
            id="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm set quà…"
            className="w-full max-w-xs rounded-full bg-cream px-4 py-2 text-sm text-wine outline-none placeholder:text-wine/50 focus:ring-2 focus:ring-gold"
          />
        </div>
        {list.length ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-cream">Không tìm thấy sản phẩm phù hợp.</p>
        )}
      </section>
    </>
  )
}
