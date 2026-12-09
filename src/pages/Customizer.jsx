import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Img } from '../components/ui.jsx'
import { customLayers, customOptions, formatVND } from '../data.js'

export default function Customizer() {
  const navigate = useNavigate()
  const [picked, setPicked] = useState({})

  const chosen = customLayers.map((l) => customOptions[l.id].find((o) => o.id === picked[l.id]))
  const total = useMemo(() => chosen.reduce((s, o) => s + (o?.price ?? 0), 0), [chosen])
  const complete = chosen.every(Boolean)

  const finish = () =>
    navigate('/bao-gia', {
      state: { product: 'Hộp quà tùy chỉnh: ' + chosen.map((o) => o.name).join(' + ') },
    })

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-10">
        <h1 className="text-4xl md:text-5xl">Customize Your Gift Box</h1>
        <p className="mt-1 font-display text-lg text-wine/70">Create a gift that tells your own story</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-6 lg:sticky lg:top-4 lg:self-start">
            <div className="rounded-lg border border-wine/60 p-4">
              <h2 className="font-body text-[11px] tracking-widest uppercase">Your gift preview</h2>
              <div className="mt-3 grid grid-cols-[1.2fr_1fr] gap-2 rounded bg-wine p-3">
                {chosen.map((o, n) => (
                  <div
                    key={n}
                    className={`rounded bg-cream p-2 text-center text-[11px] ${n === 0 ? 'row-span-2' : ''}`}
                  >
                    <span className="mb-1 inline-block rounded bg-champagne px-1.5 text-[10px]">Layer {n + 1}</span>
                    <Img alt="" tone="cream" className="aspect-square w-full rounded border border-wine/30" />
                    <p className="mt-1">{o ? o.name : 'Chưa chọn'}</p>
                    <p className="text-gold">{o ? formatVND(o.price) : 'Giá'}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-wine/60 p-4">
              <h2 className="font-body text-[11px] tracking-widest uppercase">Summary &amp; valuation</h2>
              <p className="mt-1 font-display text-lg">Your Custom Gift Box Break Down</p>
              <ul className="mt-3 space-y-2 text-sm">
                {chosen.map((o, n) => (
                  <li key={n} className="flex justify-between gap-2 border-b border-wine/15 pb-1">
                    <span>Layer 0{n + 1}: {o ? o.name : '—'}</span>
                    <span>{o ? formatVND(o.price) : ''}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[11px] tracking-widest uppercase">Estimated total price</p>
              <p className="font-display text-2xl text-wine-soft">{formatVND(total)}</p>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setPicked({})}
                  className="rounded border border-wine/50 px-3 py-1 text-[11px] tracking-wider uppercase hover:bg-wine/10"
                >
                  Reset selection
                </button>
                <button
                  disabled={!complete}
                  onClick={finish}
                  className="rounded bg-wine px-3 py-1 text-[11px] tracking-wider text-cream uppercase hover:bg-wine-soft disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Finish customizing
                </button>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            {customLayers.map((layer) => (
              <fieldset key={layer.id} className="rounded-lg border border-wine/60 p-4">
                <legend className="sr-only">{layer.title}</legend>
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-wine px-3 py-0.5 text-[11px] text-cream">Layer {layer.id}</span>
                  <h2 className="text-2xl">{layer.title}</h2>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {customOptions[layer.id].map((o) => {
                    const active = picked[layer.id] === o.id
                    return (
                      <div key={o.id} className={`rounded p-2 ${active ? 'bg-champagne ring-2 ring-wine' : 'bg-cream'}`}>
                        <Img alt={o.name} tone="cream" className="aspect-square w-full rounded" />
                        <p className="mt-2 border-t border-wine/40 pt-1 text-sm">{o.name}</p>
                        <div className="mt-1 flex items-center justify-between text-xs">
                          <span>{formatVND(o.price)}</span>
                          <button
                            onClick={() => setPicked({ ...picked, [layer.id]: o.id })}
                            aria-pressed={active}
                            className="rounded bg-wine/80 px-2 py-0.5 text-[10px] text-cream hover:bg-wine"
                          >
                            {active ? 'Đã chọn' : 'Select'}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
