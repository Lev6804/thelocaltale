import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Img } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import defaultBox from '../assets/custom/default-box.jpg'
import { useCart } from '../cart.jsx'
import { customLayers, customOptions, customPreview, formatVND } from '../data.js'

const slotClass = ['row-span-2 aspect-[519/909]', 'aspect-[495/444]', 'aspect-[495/443]']

export default function Customizer() {
  const navigate = useNavigate()
  const { add } = useCart()
  const [picked, setPicked] = useState({})

  const chosen = customLayers.map((l) => customOptions[l.id].find((o) => o.id === picked[l.id]))
  const total = useMemo(() => chosen.reduce((s, o) => s + (o?.price ?? 0), 0), [chosen])
  const complete = chosen.every(Boolean)

  const finish = () => {
    add({
      key: 'custom:' + chosen.map((o) => o.id).join('-'),
      name: 'Hộp quà tùy chỉnh',
      image: defaultBox,
      lines: chosen.map((o, n) => `Tầng ${n + 1}: ${o.name}`),
      price: total,
    })
    navigate('/gio-hang')
  }

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-10">
        <h1 className="text-4xl uppercase md:text-6xl">Thiết kế bộ quà tặng</h1>
        <p className="mt-2 font-display text-lg text-wine/70 md:text-2xl">Tạo ra món quà kể nên câu chuyện của riêng bạn</p>

        <Reveal className="mt-8 rounded-2xl border border-wine/40 bg-[#fffdf9] p-4 md:p-6">
          <h2 className="font-body text-lg font-bold uppercase">Xem trước</h2>
          <div className="mx-auto mt-4 grid max-w-[640px] grid-cols-[1.05fr_1fr] gap-2 rounded-2xl bg-[#6b1218] p-2 md:gap-3 md:p-4">
            {customPreview.map((src, n) => (
              <div key={n} className={`relative overflow-hidden rounded-2xl ${slotClass[n]}`}>
                {chosen[n] ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e6d5b8] via-[#f3ebdb] to-[#dcc9a9]">
                    <img src={chosen[n].image} alt={chosen[n].name} className="w-full object-contain" />
                  </div>
                ) : (
                  <Img src={src} alt={`Sản phẩm ${n + 1}`} tone="cream" className="h-full w-full" />
                )}
                {chosen[n] && (
                  <span className="absolute inset-x-2 bottom-2 rounded-full bg-wine/90 px-2 py-0.5 text-center text-[10px] text-cream md:text-xs">
                    {chosen[n].name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5">
            {customLayers.map((layer) => (
              <Reveal as="fieldset" key={layer.id} className="rounded-2xl border border-wine/40 bg-[#fffdf9] p-5">
                <legend className="sr-only">{layer.title}</legend>
                <h3 className="inline-block rounded-full bg-wine px-5 py-1 font-body text-sm font-bold text-cream uppercase">
                  {layer.title}
                </h3>
                <div className="mt-4 grid grid-cols-3 gap-3 md:gap-4">
                  {customOptions[layer.id].map((o) => {
                    const active = picked[layer.id] === o.id
                    return (
                      <button
                        key={o.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPicked({ ...picked, [layer.id]: o.id })}
                        className={`rounded-2xl p-2 text-left transition ${active ? 'bg-champagne ring-2 ring-wine' : 'bg-[#f3eee6] hover:bg-champagne/50'}`}
                      >
                        <Img src={o.image} alt="" tone="cream" className="aspect-[159/92] w-full rounded" />
                        <p className="mt-2 border-b border-wine/70 pb-2 font-body text-xs font-bold md:text-sm">{o.name}</p>
                        <p className="mt-4 font-body text-xs font-bold md:text-sm">{formatVND(o.price)}</p>
                      </button>
                    )
                  })}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal as="aside" className="h-fit rounded-2xl border border-wine/40 bg-[#fffdf9] p-5 lg:sticky lg:top-24">
            <h2 className="font-body text-lg font-bold uppercase">Thông tin sản phẩm</h2>
            <ul className="mt-4 space-y-5">
              {chosen.map((o, n) => (
                <li key={n} className="grid grid-cols-[110px_1fr] items-center gap-4">
                  <Img src={o?.image} alt={o?.name ?? ''} tone="cream" className="aspect-square w-full rounded-xl bg-[#f3eee6]" />
                  <div className="text-sm font-bold">
                    <p>Sản phẩm {n + 1}</p>
                    <p className="mt-1 flex justify-between gap-2 font-normal">
                      <span>{o ? o.name : 'Tên sản phẩm…'}</span>
                      <span className="shrink-0">{o ? formatVND(o.price) : 'Giá'}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-lg uppercase">Thành tiền</p>
            <p className="font-body text-2xl font-bold text-wine-soft md:text-3xl">{formatVND(total)}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPicked({})}
                className="rounded-full border border-wine bg-white py-2.5 text-sm font-bold uppercase transition hover:bg-wine/10"
              >
                Đặt lại
              </button>
              <button
                type="button"
                disabled={!complete}
                onClick={finish}
                className="rounded-full bg-wine py-2.5 text-sm font-bold text-cream uppercase transition hover:bg-wine-soft disabled:cursor-not-allowed disabled:opacity-40"
              >
                Hoàn thành
              </button>
            </div>
            {!complete && <p className="mt-2 text-xs text-wine/60">Chọn đủ 3 sản phẩm để hoàn thành.</p>}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
