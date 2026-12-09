import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import { formatVND, groups, products } from '../data.js'

const prices = products.map((p) => p.price)
const MIN = Math.min(...prices)
const MAX = Math.max(...prices)

// Bộ lọc nằm trên URL (?nhom=&gia=&xep=&q=) nên chia sẻ/quay lại đều giữ nguyên.
export default function Products() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const nhom = params.get('nhom') ?? ''
  const xep = params.get('xep') ?? ''
  const gia = Number(params.get('gia')) || MAX

  const set = (k, v) => {
    const next = new URLSearchParams(params)
    if (v === '' || v == null) next.delete(k)
    else next.set(k, v)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    const out = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q.trim().toLowerCase()) &&
        (!nhom || p.group === nhom) &&
        p.price <= gia,
    )
    if (xep === 'tang') out.sort((a, b) => a.price - b.price)
    if (xep === 'giam') out.sort((a, b) => b.price - a.price)
    return out
  }, [q, nhom, gia, xep])

  const filtered = q || nhom || xep || gia < MAX
  const chip = (active) =>
    `rounded-full px-4 py-1 text-xs tracking-wider uppercase transition ${active ? 'bg-cream text-wine' : 'border border-cream/50 text-cream hover:bg-cream/15'}`

  return (
    <>
      <section className="bg-cream py-8 text-center">
        <h1 className="text-3xl uppercase tracking-wide md:text-4xl">Danh mục sản phẩm</h1>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-8 md:px-10">
        <div className="mb-6 space-y-4 text-cream">
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => set('nhom', '')} className={chip(!nhom)}>Tất cả</button>
            {groups.map((g) => (
              <button key={g} onClick={() => set('nhom', g)} className={chip(nhom === g)}>{g}</button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <label className="flex items-center gap-3 text-xs tracking-wider uppercase">
              Giá đến {formatVND(gia)}
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={10000}
                value={gia}
                onChange={(e) => set('gia', Number(e.target.value) >= MAX ? '' : e.target.value)}
                className="accent-gold"
              />
            </label>
            <label className="flex items-center gap-2 text-xs tracking-wider uppercase">
              Sắp xếp
              <select
                value={xep}
                onChange={(e) => set('xep', e.target.value)}
                className="rounded-full bg-cream px-3 py-1 text-wine outline-none"
              >
                <option value="">Mặc định</option>
                <option value="tang">Giá tăng dần</option>
                <option value="giam">Giá giảm dần</option>
              </select>
            </label>
            <div className="ml-auto flex items-center gap-3">
              {filtered && (
                <button onClick={() => setParams({}, { replace: true })} className="text-xs underline underline-offset-4">
                  Xóa bộ lọc
                </button>
              )}
              <label className="sr-only" htmlFor="search">Tìm sản phẩm</label>
              <input
                id="search"
                value={q}
                onChange={(e) => set('q', e.target.value)}
                placeholder="Tìm set quà…"
                className="w-full max-w-xs rounded-full bg-cream px-4 py-2 text-sm text-wine outline-none placeholder:text-wine/50 focus:ring-2 focus:ring-gold"
              />
            </div>
          </div>
        </div>

        {list.length ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
            {list.map((p, n) => (
              <Reveal key={p.slug} delay={(n % 3) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-cream">
            <p>Không tìm thấy sản phẩm phù hợp.</p>
            <button onClick={() => setParams({}, { replace: true })} className="mt-3 underline">Xóa bộ lọc</button>
            <span className="mx-2">·</span>
            <Link to="/bao-gia" className="underline">Nhận báo giá riêng</Link>
          </div>
        )}
      </section>
    </>
  )
}
