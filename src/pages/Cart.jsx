import { Link, useNavigate } from 'react-router-dom'
import { Img } from '../components/ui.jsx'
import { Reveal } from '../components/motion.jsx'
import { useCart } from '../cart.jsx'
import { formatVND } from '../data.js'

const stepper =
  'flex h-6 w-6 items-center justify-center rounded-full bg-wine/80 text-sm leading-none text-cream transition hover:bg-wine'

export default function Cart() {
  const { items, total, setQty } = useCart()
  const navigate = useNavigate()

  return (
    <section className="bg-champagne">
      <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-10">
        <h1 className="border-b border-wine/50 pb-3 text-4xl uppercase md:text-5xl">Giỏ hàng</h1>

        {items.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl">Giỏ hàng của bạn đang trống.</p>
            <Link to="/danh-muc" className="mt-5 inline-block rounded-full bg-wine px-6 py-2 text-xs tracking-widest text-cream uppercase hover:bg-wine-soft">
              Xem danh mục
            </Link>
          </div>
        ) : (
          <>
            <ul>
              {items.map((it) => (
                <Reveal as="li" key={it.key} className="flex flex-wrap items-center gap-5 border-b border-wine/50 py-6">
                  <Img src={it.image} alt={it.name} tone="cream" className="aspect-[394/363] w-40 rounded md:w-48" />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-body text-lg font-bold uppercase">{it.name}</h2>
                    <ul className="mt-1 space-y-0.5 text-sm text-wine/80">
                      {it.lines.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center gap-2">
                      <button aria-label="Giảm số lượng" onClick={() => setQty(it.key, it.qty - 1)} className={stepper}>−</button>
                      <span className="w-6 text-center">{it.qty}</span>
                      <button aria-label="Tăng số lượng" onClick={() => setQty(it.key, it.qty + 1)} className={stepper}>+</button>
                    </div>
                  </div>
                  <p className="font-body text-lg font-bold md:text-xl">{formatVND(it.price * it.qty)}</p>
                </Reveal>
              ))}
            </ul>

            <div className="flex items-center justify-between py-6 font-body text-lg font-bold uppercase">
              <span>Thành tiền</span>
              <span>{formatVND(total)}</span>
            </div>
            <button
              onClick={() => navigate('/thanh-toan')}
              className="w-full rounded-full bg-wine py-4 text-lg font-bold tracking-wide text-cream uppercase shadow-md transition hover:bg-wine-soft"
            >
              Thanh toán
            </button>
            <p className="mt-4 text-center text-sm italic text-wine/70">Bạn muốn đặt quà số lượng lớn hoặc thiết kế riêng?</p>
            <Link
              to="/bao-gia"
              className="mt-3 block w-full rounded-full bg-cream py-4 text-center text-lg font-bold tracking-wide uppercase shadow-md transition hover:bg-champagne"
            >
              Yêu cầu báo giá
            </Link>
          </>
        )}
      </div>
    </section>
  )
}
